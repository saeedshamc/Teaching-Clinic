// Release script — creates GitHub release with all platform builds
const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const version = require("../package.json").version;
const distDir = path.join(__dirname, "../dist");

console.log(`Releasing v${version}...`);

// Build for all platforms
execSync("npx electron-builder --publish always", { stdio: "inherit" });

// Verify artifacts exist
const files = fs.readdirSync(distDir).filter(f =>
  f.includes(version) && (f.endsWith(".exe") || f.endsWith(".dmg") || f.endsWith(".AppImage") || f.endsWith(".deb"))
);

console.log(`\nRelease artifacts (${files.length}):`);
files.forEach(f => console.log(`  - ${f}`));

if (files.length === 0) {
  console.error("No release artifacts found!");
  process.exit(1);
}

console.log("\nRelease complete. Artifacts uploaded to GitHub Releases.");
