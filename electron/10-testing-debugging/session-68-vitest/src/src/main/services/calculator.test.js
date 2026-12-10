import { describe, it, expect, beforeEach } from "vitest";
import { add, divide, formatCurrency, validateNote } from "./calculator.js";

describe("calculator", () => {
  describe("add", () => {
    it("adds two numbers", () => {
      expect(add(2, 3)).toBe(5);
      expect(add(-1, 1)).toBe(0);
      expect(add(0.1, 0.2)).toBeCloseTo(0.3);
    });

    it("throws on non-numbers", () => {
      expect(() => add("1", 2)).toThrow("Both arguments must be numbers");
      expect(() => add(null, 2)).toThrow();
    });
  });

  describe("divide", () => {
    it("divides correctly", () => {
      expect(divide(10, 2)).toBe(5);
      expect(divide(1, 3)).toBeCloseTo(0.333);
    });

    it("throws on division by zero", () => {
      expect(() => divide(10, 0)).toThrow("Division by zero");
    });
  });

  describe("formatCurrency", () => {
    it("formats USD", () => {
      expect(formatCurrency(1234.5, "USD")).toBe("$1234.50");
    });
    it("formats EUR", () => {
      expect(formatCurrency(99.9, "EUR")).toBe("€99.90");
    });
    it("defaults to USD", () => {
      expect(formatCurrency(5)).toBe("$5.00");
    });
  });

  describe("validateNote", () => {
    it("accepts valid note", () => {
      expect(validateNote({ title: "Test" })).toEqual([]);
    });
    it("rejects empty title", () => {
      expect(validateNote({ title: "" })).toContain("Title is required");
    });
    it("rejects long title", () => {
      expect(validateNote({ title: "x".repeat(201) })).toContain("Title too long (max 200)");
    });
    it("rejects non-object", () => {
      expect(validateNote(null)).toContain("Note must be an object");
    });
  });
});
