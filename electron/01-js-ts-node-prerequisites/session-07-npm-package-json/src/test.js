// جلسه ۷ — تست ساده
// اجرا: npm test

console.log("=== Running Tests ===");

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    console.log(`  ✅ ${name}`);
    passed++;
  } catch (e) {
    console.log(`  ❌ ${name}: ${e.message}`);
    failed++;
  }
}

function assert(condition, message) {
  if (!condition) throw new Error(message || "Assertion failed");
}

test("addition works", () => {
  assert(1 + 1 === 2, "1+1 should be 2");
});

test("string concat works", () => {
  assert("hello" + "world" === "helloworld");
});

test("array methods work", () => {
  const arr = [1, 2, 3];
  assert(arr.map((x) => x * 2).join(",") === "2,4,6");
});

test("async works", async () => {
  const result = await Promise.resolve(42);
  assert(result === 42);
});

setTimeout(() => {
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed > 0 ? 1 : 0);
}, 100);
