import { describe, expect, it } from "vitest";

import { calculateTip } from "./calculateTip";

describe("calculateTip", () => {
  it("splits the bill and the tip between the people", () => {
    // The example from the Frontend Mentor design
    const { tipPerPerson, billPerPerson } = calculateTip("142.55", 15, "5");

    expect(tipPerPerson.toFixed(2)).toBe("4.28");
    expect(billPerPerson.toFixed(2)).toBe("32.79");
  });

  it("splits only the bill when no tip is selected", () => {
    expect(calculateTip("100", "", "4")).toEqual({
      tipPerPerson: 0,
      billPerPerson: 25,
    });
  });

  it("returns zero until the bill and the number of people are known", () => {
    const nothing = { tipPerPerson: 0, billPerPerson: 0 };

    expect(calculateTip("", 15, "5")).toEqual(nothing);
    expect(calculateTip("100", 15, "")).toEqual(nothing);
    expect(calculateTip("100", 15, "0")).toEqual(nothing);
  });
});
