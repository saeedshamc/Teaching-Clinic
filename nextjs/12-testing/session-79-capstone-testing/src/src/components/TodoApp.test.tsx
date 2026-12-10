import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TodoApp } from "./TodoApp";

describe("TodoApp", () => {
  it("renders empty list", () => {
    render(<TodoApp />);
    expect(screen.getByText("Todo App")).toBeInTheDocument();
  });

  it("adds task on click", async () => {
    const user = userEvent.setup();
    render(<TodoApp />);
    await user.type(screen.getByPlaceholderText("Add task..."), "Test task");
    await user.click(screen.getByText("Add"));
    expect(screen.getByText("Test task")).toBeInTheDocument();
  });

  it("adds task on Enter", async () => {
    const user = userEvent.setup();
    render(<TodoApp />);
    await user.type(screen.getByPlaceholderText("Add task..."), "Enter task{Enter}");
    expect(screen.getByText("Enter task")).toBeInTheDocument();
  });
});
