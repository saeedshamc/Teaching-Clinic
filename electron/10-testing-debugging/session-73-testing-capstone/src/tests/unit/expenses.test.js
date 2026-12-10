import { describe, it, expect, beforeEach } from "vitest";
import expenses from "../../src/main/services/expenses.js";

describe("expenses service", () => {
  beforeEach(() => expenses.clear());

  describe("add", () => {
    it("adds valid expense", () => {
      const e = expenses.add(10.50, "food", "Lunch");
      expect(e.id).toMatch(/^e\d+$/);
      expect(e.amount).toBe(10.50);
      expect(e.category).toBe("food");
    });

    it("rejects zero/negative amount", () => {
      expect(() => expenses.add(0, "food")).toThrow("positive");
      expect(() => expenses.add(-5, "food")).toThrow("positive");
    });

    it("rejects invalid category", () => {
      expect(() => expenses.add(10, "invalid")).toThrow("invalid category");
    });

    it("rounds to 2 decimals", () => {
      const e = expenses.add(10.555, "food");
      expect(e.amount).toBe(10.56);
    });

    it("truncates long description", () => {
      const e = expenses.add(10, "food", "x".repeat(300));
      expect(e.description.length).toBe(200);
    });
  });

  describe("list", () => {
    it("lists all expenses", () => {
      expenses.add(10, "food");
      expenses.add(20, "transport");
      expect(expenses.list()).toHaveLength(2);
    });

    it("filters by category", () => {
      expenses.add(10, "food");
      expenses.add(20, "transport");
      expenses.add(15, "food");
      const food = expenses.list({ category: "food" });
      expect(food).toHaveLength(2);
    });

    it("filters by amount range", () => {
      expenses.add(5, "food");
      expenses.add(50, "food");
      expenses.add(100, "food");
      const mid = expenses.list({ minAmount: 10, maxAmount: 60 });
      expect(mid).toHaveLength(1);
      expect(mid[0].amount).toBe(50);
    });

    it("sorts newest first", () => {
      expenses.add(10, "food", "first");
      expenses.add(20, "food", "second");
      const list = expenses.list();
      expect(list[0].description).toBe("second");
    });
  });

  describe("total", () => {
    it("calculates total", () => {
      expenses.add(10, "food");
      expenses.add(20, "transport");
      expenses.add(30, "food");
      expect(expenses.total()).toBe(60);
    });

    it("filters total by category", () => {
      expenses.add(10, "food");
      expenses.add(20, "transport");
      expect(expenses.total({ category: "food" })).toBe(10);
    });
  });

  describe("byCategory", () => {
    it("groups by category", () => {
      expenses.add(10, "food");
      expenses.add(20, "food");
      expenses.add(30, "transport");
      const result = expenses.byCategory();
      expect(result.food).toBe(30);
      expect(result.transport).toBe(30);
    });
  });

  describe("monthlySummary", () => {
    it("calculates monthly stats", () => {
      const now = new Date();
      expenses.add(100, "food");
      expenses.add(50, "transport");
      const summary = expenses.monthlySummary(now.getFullYear(), now.getMonth());
      expect(summary.total).toBe(150);
      expect(summary.count).toBe(2);
      expect(summary.avg).toBe(75);
    });
  });

  describe("remove", () => {
    it("removes expense", () => {
      const e = expenses.add(10, "food");
      expect(expenses.remove(e.id)).toBe(true);
      expect(expenses.get(e.id)).toBeNull();
    });
  });
});
