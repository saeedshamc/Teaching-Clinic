import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SignupForm } from "./SignupForm";

describe("SignupForm", () => {
  it("shows error for invalid email", async () => {
    const user = userEvent.setup();
    render(<SignupForm />);
    await user.type(screen.getByLabelText("Email"), "invalid");
    await user.click(screen.getByText("Submit"));
    expect(screen.getByText("Invalid email")).toBeInTheDocument();
  });

  it("shows success for valid email", async () => {
    const user = userEvent.setup();
    render(<SignupForm />);
    await user.type(screen.getByLabelText("Email"), "test@example.com");
    await user.click(screen.getByText("Submit"));
    expect(screen.getByText("Success!")).toBeInTheDocument();
  });
});
