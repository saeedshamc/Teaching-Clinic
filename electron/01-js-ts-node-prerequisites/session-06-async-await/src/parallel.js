// جلسه ۶ — Parallel execution و Promise methods
// اجرا: node src/parallel.js

console.log("=== Parallel Execution ===\n");

function delay(ms, value) {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

// Promise.all — همه باید موفق شوند
async function allDemo() {
  console.log("--- Promise.all ---");
  const start = Date.now();

  const results = await Promise.all([
    delay(1000, "Task A"),
    delay(500, "Task B"),
    delay(1500, "Task C"),
  ]);

  console.log(`All completed in ${Date.now() - start}ms`);
  console.log(`Results: ${results.join(", ")}`);
}

// Promise.allSettled — همه تمام شوند حتی اگر fail شوند
async function allSettledDemo() {
  console.log("\n--- Promise.allSettled ---");

  const results = await Promise.allSettled([
    delay(500, "Success 1"),
    Promise.reject(new Error("Failure 1")),
    delay(300, "Success 2"),
    Promise.reject(new Error("Failure 2")),
  ]);

  results.forEach((result, i) => {
    if (result.status === "fulfilled") {
      console.log(`Task ${i}: ✅ ${result.value}`);
    } else {
      console.log(`Task ${i}: ❌ ${result.reason.message}`);
    }
  });
}

// Promise.race — اولین یکی که تمام شود
async function raceDemo() {
  console.log("\n--- Promise.race ---");

  const winner = await Promise.race([
    delay(2000, "Slow task"),
    delay(500, "Fast task"),
    delay(1000, "Medium task"),
  ]);

  console.log(`Winner: ${winner}`);
}

// Promise.any — اولین موفق
async function anyDemo() {
  console.log("\n--- Promise.any ---");

  const first = await Promise.any([
    delay(1000).then(() => Promise.reject(new Error("Fail 1"))),
    delay(500, "Success!"),
    delay(2000, "Too late"),
  ]);

  console.log(`First success: ${first}`);
}

// Sequential vs Parallel comparison
async function comparisonDemo() {
  console.log("\n--- Sequential vs Parallel ---");

  // Sequential
  let start = Date.now();
  await delay(500, "A");
  await delay(500, "B");
  await delay(500, "C");
  console.log(`Sequential: ${Date.now() - start}ms`);

  // Parallel
  start = Date.now();
  await Promise.all([delay(500, "A"), delay(500, "B"), delay(500, "C")]);
  console.log(`Parallel: ${Date.now() - start}ms`);
}

async function main() {
  await allDemo();
  await allSettledDemo();
  await raceDemo();
  await anyDemo();
  await comparisonDemo();

  console.log("\nSESSION-06-PARALLEL-OK");
}

main();
