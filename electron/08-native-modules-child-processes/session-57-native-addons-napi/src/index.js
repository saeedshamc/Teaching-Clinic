// JS wrapper برای native addon
let native = null;

try {
  native = require("./build/Release/native_demo.node");
} catch (e) {
  console.warn("Native addon not built:", e.message);
  // fallback به JS
  native = {
    hello: () => "Hello from JS fallback!",
    add: (a, b) => a + b,
    fibonacci: (n) => {
      let a = 0, b = 1;
      for (let i = 0; i < n; i++) { [a, b] = [b, a + b]; }
      return a;
    },
    square: (x) => x * x,
  };
}

module.exports = native;
