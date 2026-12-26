import { describe, expect, test } from "vitest";
import { AnalyticsEngine } from "../src/analytics/engine.ts";
import type { OutreachTelemetryRecord } from "../src/analytics/types.ts";
import { SimClock } from "../src/clock.ts";

const START = Date.UTC(2026, 10, 1, 12, 0, 0);

function record(partial: Partial<OutreachTelemetryRecord>): OutreachTelemetryRecord {
  return {
    occurredAt: START,
    appId: "love",
    city: "nyc",
    channel: "sms",
    localDayOfWeek: 0,
    localHour: 12,
    sent: 0,
    delivered: 0,
    clicked: 0,
    replied: 0,
    converted: 0,
    stopped: 0,
    bounced: 0,
    rateLimited429: 0,
    ...partial,
  };
}

describe("computeOutreachHeatmap delivered-denominator rates", () => {
  test("stops on delivered messages trip the guardrail even when sent is recorded as 0", () => {
    const engine = new AnalyticsEngine({ clock: new SimClock(START) });
    engine.ingestOutreach([
      record({ templateId: "t1", personaId: "p1", sent: 0, delivered: 100, replied: 25, stopped: 10 }),
    ]);
    const heatmap = engine.computeOutreachHeatmap();
    const row = heatmap.templateLift.find(r => r.templateId === "t1")!;
    expect(row.stopRate).toBe(0.1);
    expect(row.replyRate).toBe(0.25);
    expect(row.stopGuardrailBreached).toBe(true);
    const cell = heatmap.cells.find(c => c.dayOfWeek === 0 && c.hour === 12)!;
    expect(cell.stopRate).toBe(0.1);
    expect(cell.replyRate).toBe(0.25);
  });

  test("a low stop rate on delivered messages stays under the guardrail", () => {
    const engine = new AnalyticsEngine({ clock: new SimClock(START) });
    engine.ingestOutreach([
      record({ templateId: "t1", personaId: "p1", sent: 100, delivered: 100, stopped: 1 }),
    ]);
    const row = engine.computeOutreachHeatmap().templateLift[0]!;
    expect(row.stopRate).toBe(0.01);
    expect(row.stopGuardrailBreached).toBe(false);
  });
});
