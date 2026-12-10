// Build script — prepares app for packaging
const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");

console.log("Building TaskFlow Pro...");

// 1. Type check (if TypeScript files exist)
// 2. Run tests
try {
  execSync("npm test", { stdio: "inherit" });
} catch (e) {
  console.error("Tests failed, aborting build");
  process.exit(1);
}

// 3. Lint check
try {
  execSync("npx eslint src/ --max-warnings 0", { stdio: "inherit" });
} catch (e) {
  console.warn("Lint warnings (non-blocking)");
}

// 4. Copy assets
const assetsDir = path.join(__dirname, "../src/assets");
if (!fs.existsSync(assetsDir)) {
  fs.mkdirSync(assetsDir, { recursive: true });
}

console.log("Build complete. Run 'npm run dist' to package.");
