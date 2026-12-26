import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TestButton from "./TestButton";

describe("TestButton Component", () => {
  it("should render the button with the provided label", () => {
    render(<TestButton label="Contact Me" />);

    expect(
      screen.getByRole("button", { name: "Contact Me" })
    ).toBeInTheDocument();
  });

  it("should call onClick when the button is clicked", async () => {
    const handleClick = vi.fn();
    const user = userEvent.setup();

    render(
      <TestButton label="Contact Me" onClick={handleClick} />
    );

    await user.click(
      screen.getByRole("button", { name: "Contact Me" })
    );

    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});