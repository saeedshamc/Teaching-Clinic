// Pure business logic — no Electron imports, fully testable.

function add(a, b) {
  if (typeof a !== "number" || typeof b !== "number") {
    throw new Error("Both arguments must be numbers");
  }
  return a + b;
}

function divide(a, b) {
  if (typeof a !== "number" || typeof b !== "number") {
    throw new Error("Both arguments must be numbers");
  }
  if (b === 0) throw new Error("Division by zero");
  return a / b;
}

function formatCurrency(amount, currency = "USD") {
  const symbols = { USD: "$", EUR: "€", GBP: "£", IRR: "﷼" };
  const symbol = symbols[currency] || currency;
  return `${symbol}${amount.toFixed(2)}`;
}

function validateNote(note) {
  const errors = [];
  if (!note || typeof note !== "object") {
    errors.push("Note must be an object");
    return errors;
  }
  if (typeof note.title !== "string" || note.title.trim().length === 0) {
    errors.push("Title is required");
  }
  if (note.title && note.title.length > 200) {
    errors.push("Title too long (max 200)");
  }
  if (note.tags && !Array.isArray(note.tags)) {
    errors.push("Tags must be an array");
  }
  return errors;
}

module.exports = { add, divide, formatCurrency, validateNote };
