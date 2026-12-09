// Check dependencies for risky patterns
const { execSync } = require("child_process");

const NATIVE_MODULES = ["better-sqlite3", "serialport", "sqlite3", "bcrypt", "sharp", "canvas"];
const RISKY_PATTERNS = [
  { pattern: /postinstall/i, risk: "runs code on install" },
  { pattern: /preinstall/i, risk: "runs code on install" },
  { pattern: /node-gyp/i, risk: "requires build tools" },
];

function getDeps() {
  try {
    const out = execSync("npm ls --all --json --depth=0 2>/dev/null", { encoding: "utf8" });
    return JSON.parse(out);
  } catch {
    return {};
  }
}

const tree = getDeps();
const allDeps = { ...(tree.dependencies || {}), ...(tree.devDependencies || {}) };

console.log("=== Dependency Risk Check ===\n");

// Check for native modules
console.log("Native modules (require build/prebuild):");
let found = false;
for (const mod of NATIVE_MODULES) {
  if (allDeps[mod]) {
    console.log(`  ⚠ ${mod}@${allDeps[mod].version}`);
    found = true;
  }
}
if (!found) console.log("  None found.");

// Check for risky scripts
console.log("\nPackages with install scripts:");
for (const [name, info] of Object.entries(allDeps)) {
  if (info.scripts) {
    const risky = Object.keys(info.scripts).filter(s =>
      RISKY_PATTERNS.some(r => r.pattern.test(s))
    );
    if (risky.length) {
      console.log(`  ⚠ ${name}: ${risky.join(", ")}`);
    }
  }
}

// Check for very old versions
console.log("\nPotentially outdated (major version behind):");
const STALE = { electron: "33" };
for (const [name, minVer] of Object.entries(STALE)) {
  const installed = allDeps[name]?.version;
  if (installed) {
    const major = parseInt(installed.split(".")[0]);
    if (major < parseInt(minVer)) {
      console.log(`  ⚠ ${name}@${installed} (expected >= ${minVer}.x)`);
    }
  }
}

console.log("\n=== Recommendations ===");
console.log("1. Run 'npm audit' regularly");
console.log("2. Pin critical dependencies to exact versions");
console.log("3. Review all postinstall scripts before running");
console.log("4. Use 'npm ci' in CI/CD for reproducible builds");
console.log("5. Generate SBOM with 'node sbom.js'");
