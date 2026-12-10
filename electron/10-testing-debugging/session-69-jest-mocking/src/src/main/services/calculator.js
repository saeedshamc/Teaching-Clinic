// Pure business logic
function add(a, b) {
  if (typeof a !== "number" || typeof b !== "number") throw new Error("numbers required");
  return a + b;
}

function multiply(a, b) {
  if (typeof a !== "number" || typeof b !== "number") throw new Error("numbers required");
  return a * b;
}

function debounce(fn, ms) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

module.exports = { add, multiply, debounce };
