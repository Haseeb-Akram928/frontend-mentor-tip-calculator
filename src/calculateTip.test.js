import { describe, expect, it } from "vitest";

import { calculateTip, getInputErrors } from "./calculateTip";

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
  });

  it.each([
    ["a negative bill", ["-100", 15, "5"]],
    ["a negative tip", ["100", "-15", "5"]],
    ["zero people", ["100", 15, "0"]],
    ["a negative number of people", ["100", 15, "-5"]],
    ["part of a person", ["100", 15, "2.5"]],
  ])("returns zero for %s", (_, values) => {
    expect(calculateTip(...values)).toEqual({
      tipPerPerson: 0,
      billPerPerson: 0,
    });
  });
});

describe("getInputErrors", () => {
  const noErrors = { bill: "", tip: "", people: "" };

  it("accepts empty fields and valid values", () => {
    expect(getInputErrors("", "", "")).toEqual(noErrors);
    expect(getInputErrors("142.55", 15, "5")).toEqual(noErrors);
    expect(getInputErrors("0", "0", "1")).toEqual(noErrors);
  });

  it.each([
    ["-1", "", "", { bill: "Can't be negative" }],
    ["", "-1", "", { tip: "Can't be negative" }],
    ["", "", "-1", { people: "Can't be negative" }],
    ["", "", "0", { people: "Can't be zero" }],
    ["", "", "2.5", { people: "Whole numbers only" }],
  ])("explains bill %j, tip %j, people %j", (bill, tip, people, expected) => {
    expect(getInputErrors(bill, tip, people)).toEqual({
      ...noErrors,
      ...expected,
    });
  });
});
