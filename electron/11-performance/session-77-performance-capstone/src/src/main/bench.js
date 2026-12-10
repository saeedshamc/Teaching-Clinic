// Performance benchmark suite — measures startup, memory, and module load times.
import { performance } from "perf_hooks";
import { getLoadStats } from "./lazy-modules.js";

export function runBenchmark() {
  const results = {};
  const t0 = performance.now();

  // Startup time (since process start)
  results.startupMs = process.uptime() * 1000;

  // Memory
  const mem = process.memoryUsage();
  results.memoryMB = {
    rss: Math.round(mem.rss / 1048576),
    heapUsed: Math.round(mem.heapUsed / 1048576),
    heapTotal: Math.round(mem.heapTotal / 1048576),
    external: Math.round(mem.external / 1048576),
  };

  // Lazy module load times
  results.lazyModules = getLoadStats();

  // GC simulation — force GC if available
  if (global.gc) {
    global.gc();
    results.memoryAfterGC = Math.round(process.memoryUsage().heapUsed / 1048576);
  }

  results.totalBenchMs = performance.now() - t0;

  // Print report
  console.log("\n=== Performance Benchmark ===");
  console.log(`Startup: ${results.startupMs.toFixed(1)}ms`);
  console.log(`Memory RSS: ${results.memoryMB.rss}MB | Heap: ${results.memoryMB.heapUsed}MB`);
  results.lazyModules.forEach(m =>
    console.log(`  ${m.path}: ${m.loadTime}ms`)
  );
  if (results.memoryAfterGC)
    console.log(`Heap after GC: ${results.memoryAfterGC}MB`);
  console.log(`Bench total: ${results.totalBenchMs.toFixed(1)}ms`);
  console.log("=============================\n");

  return results;
}
