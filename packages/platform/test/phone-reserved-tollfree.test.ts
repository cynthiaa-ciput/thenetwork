import { describe, expect, test } from "vitest";
import { normalizePhone, usOrCanadaArea } from "../src/phone.ts";

describe("reserved toll-free area codes", () => {
  test("822 and 880-887/889 are not US/Canadian geographic numbers", () => {
    // NANPA reserves 822 and 880-887/889 for future toll-free use, like the in-service
    // 800/833/844/855/866/877/888 already excluded; no subscriber can hold one today.
    for (const area of ["822", "880", "881", "882", "883", "884", "885", "886", "887", "889"]) {
      expect(usOrCanadaArea(area)).toBe(false);
      expect(normalizePhone(`+1 ${area} 555 0101`)).toBeUndefined();
    }
  });

  test("control: a geographic area code still normalizes", () => {
    expect(usOrCanadaArea("212")).toBe(true);
    expect(normalizePhone("+1 212 555 0101")).toBe("+12125550101");
  });
});
