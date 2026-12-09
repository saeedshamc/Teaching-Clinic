// جلسه ۷ — package.json و npm scripts
// اجرا: npm run demo

import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));

console.log("=== package.json Demo ===\n");

// خواندن package.json
const pkg = JSON.parse(readFileSync(join(__dirname, "package.json"), "utf8"));

console.log(`Name: ${pkg.name}`);
console.log(`Version: ${pkg.version}`);
console.log(`Description: ${pkg.description}`);
console.log(`Type: ${pkg.type}`);
console.log(`Main: ${pkg.main}`);
console.log(`\nScripts:`);
Object.entries(pkg.scripts).forEach(([name, cmd]) => {
  console.log(`  ${name}: ${cmd}`);
});
console.log(`\nDependencies: ${Object.keys(pkg.dependencies).length}`);
console.log(`DevDependencies: ${Object.keys(pkg.devDependencies).length}`);
console.log(`Engines: Node ${pkg.engines.node}`);

// تست lifecycle hooks
console.log("\n=== Lifecycle Hooks Demo ===");
console.log("Running: npm run build");
console.log("Should see: Linting... then Build complete!");

console.log("\nSESSION-07-OK");
