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

describe("computeOutreachHeatmap template identity", () => {
  test("template/persona pairs that a pipe join would merge stay separate rows", () => {
    const engine = new AnalyticsEngine({ clock: new SimClock(START) });
    engine.ingestOutreach([
      record({ templateId: "a|b", personaId: "c", sent: 10, delivered: 10 }),
      record({ templateId: "a", personaId: "b|c", sent: 7, delivered: 7 }),
    ]);
    const rows = engine.computeOutreachHeatmap().templateLift;
    expect(rows).toHaveLength(2);
    expect(rows.find(r => r.templateId === "a|b" && r.personaId === "c")?.sent).toBe(10);
    expect(rows.find(r => r.templateId === "a" && r.personaId === "b|c")?.sent).toBe(7);
  });

  test("the same template/persona/channel still aggregates into one row", () => {
    const engine = new AnalyticsEngine({ clock: new SimClock(START) });
    engine.ingestOutreach([
      record({ templateId: "a|b", personaId: "c", sent: 10, delivered: 10 }),
      record({ templateId: "a|b", personaId: "c", sent: 5, delivered: 5 }),
    ]);
    const rows = engine.computeOutreachHeatmap().templateLift;
    expect(rows).toHaveLength(1);
    expect(rows[0]?.sent).toBe(15);
  });
});
