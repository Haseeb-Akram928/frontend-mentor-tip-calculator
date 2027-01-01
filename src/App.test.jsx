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
});
