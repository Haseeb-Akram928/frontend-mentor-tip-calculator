import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import App from "./App.jsx";

// Returns the two amounts in the order they are shown: [tip, total].
function shownAmounts() {
  return screen.getAllByText(/^\$/).map((amount) => amount.textContent);
}

describe("calculating the tip", () => {
  it("starts with empty amounts", () => {
    render(<App />);

    expect(shownAmounts()).toEqual(["$0.00", "$0.00"]);
  });

  it("splits the bill with one of the preset tips", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText("Bill"), "142.55");
    await user.click(screen.getByRole("button", { name: "15%" }));
    await user.type(screen.getByLabelText("Number of People"), "5");

    expect(shownAmounts()).toEqual(["$4.28", "$32.79"]);
  });

  it("splits the bill with a custom tip", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText("Bill"), "200");
    await user.type(screen.getByLabelText("Number of People"), "4");
    await user.click(screen.getByRole("button", { name: "Custom" }));
    expect(screen.getByLabelText("Custom tip %")).toHaveFocus();
    await user.keyboard("12.5");

    expect(shownAmounts()).toEqual(["$6.25", "$56.25"]);
  });

  it("replaces a custom tip with a preset one and shows it as pressed", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: "Custom" }));
    await user.keyboard("12");
    await user.click(screen.getByRole("button", { name: "25%" }));

    expect(screen.queryByLabelText("Custom tip %")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { pressed: true })).toHaveTextContent(
      "25%"
    );
  });

  it("announces the amounts", () => {
    render(<App />);

    expect(screen.getByRole("status")).toHaveTextContent("Tip Amount");
    expect(screen.getByRole("status")).toHaveTextContent("Total");
  });
});

describe("invalid values", () => {
  async function fillIn(user, { bill, tip, people }) {
    await user.type(screen.getByLabelText("Bill"), bill);
    await user.click(screen.getByRole("button", { name: "Custom" }));
    await user.keyboard(tip);
    await user.type(screen.getByLabelText("Number of People"), people);
  }

  it.each([
    ["Bill", "Can't be negative", { bill: "-100", tip: "10", people: "4" }],
    [
      "Custom tip %",
      "Can't be negative",
      { bill: "100", tip: "-10", people: "4" },
    ],
    [
      "Number of People",
      "Can't be negative",
      { bill: "100", tip: "10", people: "-4" },
    ],
    [
      "Number of People",
      "Can't be zero",
      { bill: "100", tip: "10", people: "0" },
    ],
    [
      "Number of People",
      "Whole numbers only",
      { bill: "100", tip: "10", people: "2.5" },
    ],
  ])("explains the mistake in %s: %s", async (label, message, values) => {
    const user = userEvent.setup();
    render(<App />);

    await fillIn(user, values);

    const field = screen.getByLabelText(label);
    expect(field).toBeInvalid();
    expect(field).toHaveAccessibleDescription(message);
    expect(screen.getAllByRole("alert")).toHaveLength(1);
    expect(shownAmounts()).toEqual(["$0.00", "$0.00"]);
  });

  it("shows no message for valid values", async () => {
    const user = userEvent.setup();
    render(<App />);

    await fillIn(user, { bill: "100.50", tip: "0", people: "1" });

    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    for (const field of screen.getAllByRole("spinbutton")) {
      expect(field).toBeValid();
    }
    expect(shownAmounts()).toEqual(["$0.00", "$100.50"]);
  });
});

describe("resetting", () => {
  it("is disabled while there is nothing to reset", () => {
    render(<App />);

    expect(screen.getByRole("button", { name: "Reset" })).toBeDisabled();
  });

  it.each([
    ["the bill", (user) => user.type(screen.getByLabelText("Bill"), "20")],
    [
      "the number of people",
      (user) => user.type(screen.getByLabelText("Number of People"), "2"),
    ],
    [
      "a preset tip",
      (user) => user.click(screen.getByRole("button", { name: "10%" })),
    ],
    [
      "the custom tip field",
      (user) => user.click(screen.getByRole("button", { name: "Custom" })),
    ],
  ])("is possible when only %s was used", async (_, useField) => {
    const user = userEvent.setup();
    render(<App />);
    const resetButton = screen.getByRole("button", { name: "Reset" });

    await useField(user);
    expect(resetButton).toBeEnabled();

    await user.click(resetButton);
    expect(resetButton).toBeDisabled();
    expect(screen.getByLabelText("Bill")).toHaveDisplayValue("");
    expect(screen.getByLabelText("Number of People")).toHaveDisplayValue("");
    expect(screen.getByRole("button", { name: "Custom" })).toBeInTheDocument();
  });

  it("replaces the fields, so that invalid text does not stay in them", async () => {
    const user = userEvent.setup();
    render(<App />);
    const bill = screen.getByLabelText("Bill");

    await user.type(screen.getByLabelText("Number of People"), "2");
    await user.click(screen.getByRole("button", { name: "Reset" }));

    // jsdom cannot hold text like "1-2" in a number field as browsers do
    expect(bill).not.toBeInTheDocument();
    expect(screen.getByLabelText("Bill")).toHaveDisplayValue("");
  });
});
