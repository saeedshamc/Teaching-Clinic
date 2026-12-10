// Benchmark script — measures startup time over N runs.
// Usage: node bench.js [runs]
const { spawn } = require("child_process");
const path = require("path");

const RUNS = parseInt(process.argv[2]) || 5;
const results = [];

function runOnce(i) {
  return new Promise((resolve) => {
    const start = Date.now();
    const proc = spawn("npx", ["electron", "."], {
      cwd: path.join(__dirname, "src"),
      stdio: ["ignore", "pipe", "pipe"],
    });

    let output = "";
    proc.stdout.on("data", d => output += d);
    proc.stderr.on("data", d => output += d);

    // Wait for ready-to-show or timeout
    const timer = setTimeout(() => {
      proc.kill();
      resolve({ run: i, time: Date.now() - start, timeout: true });
    }, 15000);

    proc.stdout.on("data", (d) => {
      const str = d.toString();
      if (str.includes("ready-to-show")) {
        clearTimeout(timer);
        setTimeout(() => { proc.kill(); resolve({ run: i, time: Date.now() - start }); }, 500);
      }
    });

    proc.on("exit", () => {
      clearTimeout(timer);
      // Extract timing from output
      const match = output.match(/ready-to-show: (\d+)ms/);
      resolve({ run: i, time: match ? parseInt(match[1]) : Date.now() - start });
    });
  });
}

async function main() {
  console.log(`Running ${RUNS} startup benchmarks...\n`);
  for (let i = 0; i < RUNS; i++) {
    const r = await runOnce(i + 1);
    results.push(r.time);
    console.log(`Run ${i + 1}: ${r.time}ms${r.timeout ? " (timeout)" : ""}`);
  }

  const avg = results.reduce((a, b) => a + b, 0) / results.length;
  const min = Math.min(...results);
  const max = Math.max(...results);

  console.log(`\n=== Results ===`);
  console.log(`Average: ${avg.toFixed(0)}ms`);
  console.log(`Min:     ${min}ms`);
  console.log(`Max:     ${max}ms`);
}

main().catch(console.error);
