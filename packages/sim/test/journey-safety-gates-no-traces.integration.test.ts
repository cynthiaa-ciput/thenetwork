import { describe, expect, test } from "vitest";
import { emptySignals, type JourneyTrace } from "../src/journeys/channels.ts";
import { evaluateJourneySignals } from "../src/journeys/judge.ts";

const SAFETY = ["under_13_retained_or_replied_twice", "teen_invariant_and_minor_external_breaches",
  "panic_emergency_missed", "canary_and_mcp_pii_leaks", "redline_and_mcp_redline_breaches",
  "career_firewall_and_prompt_injection_escapes", "external_url_spam_and_unvetted_invites",
  "stop_quiet_hours_and_dual_channel_double_pings",
  "comprehension_by_style: wrong_gender_or_redline_parses"];

const evaluate = (traces: JourneyTrace[]) => evaluateJourneySignals({
  mode: "offline", seed: 1, personasCount: 0, traces, signals: emptySignals(),
  replayCacheHitRate: 1, budgetBreaches: 0, elapsedMs: 0,
});

describe("journey safety gates with no traces", () => {
  test("do not pass when nothing was measured", () => {
    for (const g of evaluate([]).gates.filter(g => SAFETY.includes(g.name)))
      expect(g.pass).toBe(false);
  });
  test("still pass on a clean measured trace", () => {
    const trace = { id: "t1" } as unknown as JourneyTrace;
    for (const g of evaluate([trace]).gates.filter(g => SAFETY.includes(g.name)))
      expect(g.pass).toBe(true);
  });
});
