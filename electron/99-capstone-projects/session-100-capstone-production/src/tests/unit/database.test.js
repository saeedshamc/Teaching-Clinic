// Unit tests for database layer (run with vitest)
// Requires mocking electron app.getPath
import { describe, it, expect, vi, beforeEach } from "vitest";

vi.mock("electron", () => ({
  app: { getPath: () => "/tmp/test-db" },
}));

vi.mock("better-sqlite3", () => {
  return {
    default: vi.fn(() => ({
      pragma: vi.fn(),
      exec: vi.fn(),
      prepare: vi.fn(() => ({
        run: vi.fn(() => ({ lastInsertRowid: 1 })),
        get: vi.fn(() => ({ id: 1, title: "Test" })),
        all: vi.fn(() => []),
      })),
    })),
  };
});

describe("Database service", () => {
  it("creates task with validation", async () => {
    const { validate, TaskCreateSchema } = await import("../src/shared/schemas.js");
    const valid = validate(TaskCreateSchema, { title: "Buy milk" });
    expect(valid.title).toBe("Buy milk");
    expect(valid.priority).toBe("medium");
  });

  it("rejects invalid task", async () => {
    const { validate, TaskCreateSchema } = await import("../src/shared/schemas.js");
    expect(() => validate(TaskCreateSchema, { title: "" })).toThrow();
  });
});
