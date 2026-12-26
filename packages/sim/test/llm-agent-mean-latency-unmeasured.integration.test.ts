import { describe, expect, test } from "vitest";
import { LLMPersonaAgent } from "../src/agent/llmAgent.ts";

const stubLlm = { chat: async () => { throw new Error("not called"); } };

describe("llm agent usage summary", () => {
  test("mean latency with no responses is NaN, not a measured 0ms", () => {
    const agent = new LLMPersonaAgent(stubLlm as never, 0);
    expect(agent.usageSummary().meanLatencyMs).toBeNaN();
    const info = { usage: { promptTokens: 1, completionTokens: 1, reasoningTokens: 0 }, costMicro: 0, latencyMs: 300 };
    agent.recordResponse(info as never);
    agent.recordResponse({ ...info, latencyMs: 0 } as never);
    expect(agent.usageSummary().meanLatencyMs).toBe(150);
  });
});
