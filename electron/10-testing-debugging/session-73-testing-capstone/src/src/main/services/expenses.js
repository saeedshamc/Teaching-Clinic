// Expenses service — pure logic, fully testable.
const expenses = new Map();
let seq = 1;

const CATEGORIES = ["food", "transport", "utilities", "entertainment", "other"];

function add(amount, category, description = "") {
  if (typeof amount !== "number" || amount <= 0) throw new Error("amount must be positive");
  if (!CATEGORIES.includes(category)) throw new Error(`invalid category: ${category}`);
  if (typeof description !== "string") throw new Error("description must be string");

  const expense = {
    id: `e${seq}`,
    seq,
    amount: Math.round(amount * 100) / 100, // 2 decimals
    category,
    description: description.slice(0, 200),
    createdAt: Date.now(),
  };
  expenses.set(expense.id, expense);
  seq++;
  return expense;
}

function list(filter = {}) {
  let result = [...expenses.values()];
  if (filter.category) result = result.filter(e => e.category === filter.category);
  if (filter.minAmount) result = result.filter(e => e.amount >= filter.minAmount);
  if (filter.maxAmount) result = result.filter(e => e.amount <= filter.maxAmount);
  if (filter.from) result = result.filter(e => e.createdAt >= filter.from);
  if (filter.to) result = result.filter(e => e.createdAt <= filter.to);
  // Sort by insertion order (seq desc) — Date.now() can tie within the same ms.
  return result.sort((a, b) => b.seq - a.seq);
}

function get(id) {
  return expenses.get(id) || null;
}

function remove(id) {
  return expenses.delete(id);
}

function total(filter = {}) {
  return list(filter).reduce((sum, e) => sum + e.amount, 0);
}

function byCategory(filter = {}) {
  const result = {};
  for (const e of list(filter)) {
    result[e.category] = (result[e.category] || 0) + e.amount;
  }
  return result;
}

function monthlySummary(year, month) {
  const from = new Date(year, month, 1).getTime();
  const to = new Date(year, month + 1, 0, 23, 59, 59).getTime();
  const filtered = list({ from, to });
  return {
    total: filtered.reduce((s, e) => s + e.amount, 0),
    count: filtered.length,
    byCategory: byCategory({ from, to }),
    avg: filtered.length ? filtered.reduce((s, e) => s + e.amount, 0) / filtered.length : 0,
  };
}

function clear() {
  expenses.clear();
  seq = 1;
}

module.exports = { add, list, get, remove, total, byCategory, monthlySummary, clear, CATEGORIES };
