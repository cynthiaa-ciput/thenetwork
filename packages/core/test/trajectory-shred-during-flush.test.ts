import { describe, expect, it } from "vitest";
import { SimClock } from "../src/index.ts";
import {
  BufferedTrajectoryWriter,
  MemoryTrajectoryBlobStore,
  MemoryTrajectoryKeyRing,
  MemoryTrajectoryManifestStore,
  type TrajectoryBlobStore,
  type TrajectoryKeyRing,
  type TrajectorySpan,
} from "../src/trajectory/index.ts";

const MASTER_KEY = "test-master-trajectory-key-at-least-32-bytes-long!!";

const span = (traceId: string, personId: string): TrajectorySpan => ({
  schemaVersion: 1,
  traceId,
  spanId: `${traceId}-span`,
  app: "shared",
  kind: "turn",
  name: "turn",
  startedAt: Date.UTC(2026, 0, 1),
  durationMs: 10,
  personId,
  status: "ok",
  payload: { note: "hello" },
});

describe("trajectory shred landing during a flush", () => {
  it("redacts a span encoded before the shred, like a span that became minor", async () => {
    const inner = new MemoryTrajectoryKeyRing(MASTER_KEY);
    const manifestStore = new MemoryTrajectoryManifestStore();
    let writer!: BufferedTrajectoryWriter;
    let shredded = false;
    const keyRing: TrajectoryKeyRing = {
      async getOrCreateDek(subject) {
        // trace-a is encoded first; shred its person while trace-b encodes.
        if (subject.personId === "p2" && !shredded) {
          shredded = true;
          await writer.shredPerson("p1");
        }
        return inner.getOrCreateDek(subject);
      },
      resolveDek: (ref) => inner.resolveDek(ref),
      shredPerson: (personId) => inner.shredPerson(personId),
    };
    writer = new BufferedTrajectoryWriter({
      blobStore: new MemoryTrajectoryBlobStore(),
      manifestStore,
      keyRing,
      clock: new SimClock(Date.UTC(2026, 0, 1)),
      workerId: "test",
      flushIntervalMs: 0,
    });
    writer.record(span("trace-a", "p1"));
    writer.record(span("trace-b", "p2"));
    await writer.flush();

    const [read] = await writer.readTrace("shared", "trace-a", { decrypt: true });
    expect(read?.payloadState).toBe("redacted");
    const row = await manifestStore.getByTraceId("shared", "trace-a");
    expect(row?.personId).toBeNull();
    expect(row?.flags).toContain("shredded");
  });

  it("does not resurrect the personId in the manifest when the shred lands during put", async () => {
    const innerBlob = new MemoryTrajectoryBlobStore();
    const manifestStore = new MemoryTrajectoryManifestStore();
    let writer!: BufferedTrajectoryWriter;
    const blobStore: TrajectoryBlobStore = {
      kind: "memory",
      async put(key, bytes, contentType) {
        await writer.shredPerson("p1");
        return innerBlob.put(key, bytes, contentType);
      },
      get: (key) => innerBlob.get(key),
      list: (prefix, startAfter) => innerBlob.list(prefix, startAfter),
      delete: (key) => innerBlob.delete(key),
    };
    writer = new BufferedTrajectoryWriter({
      blobStore,
      manifestStore,
      keyRing: new MemoryTrajectoryKeyRing(MASTER_KEY),
      clock: new SimClock(Date.UTC(2026, 0, 1)),
      workerId: "test",
      flushIntervalMs: 0,
    });
    writer.record(span("trace-a", "p1"));
    await writer.flush();

    const row = await manifestStore.getByTraceId("shared", "trace-a");
    expect(row?.personId).toBeNull();
    expect(row?.flags).toContain("shredded");
  });
});
