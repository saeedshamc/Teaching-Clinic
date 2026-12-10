import { describe, it, expect, beforeEach } from "vitest";
import { list, add, remove, findByTag, clear } from "./notes.js";

describe("notes service", () => {
  beforeEach(() => clear());

  it("adds and lists notes", () => {
    add("First");
    add("Second", ["work"]);
    const all = list();
    expect(all).toHaveLength(2);
    expect(all[0].title).toBe("Second"); // newest first
  });

  it("rejects empty title", () => {
    expect(() => add("")).toThrow("Title is required");
    expect(() => add("   ")).toThrow();
  });

  it("rejects long title", () => {
    expect(() => add("x".repeat(201))).toThrow("Title too long");
  });

  it("filters by tag", () => {
    add("A", ["work", "urgent"]);
    add("B", ["personal"]);
    add("C", ["work"]);
    const work = findByTag("work");
    expect(work).toHaveLength(2);
    expect(work.map(n => n.title)).toEqual(["C", "A"]);
  });

  it("removes notes", () => {
    const n = add("Temp");
    expect(remove(n.id)).toBe(true);
    expect(list()).toHaveLength(0);
    expect(remove("nonexistent")).toBe(false);
  });

  it("sanitizes tags", () => {
    const n = add("Test", ["ok", 123, null, "fine"]);
    expect(n.tags).toEqual(["ok", "fine"]);
  });
});
