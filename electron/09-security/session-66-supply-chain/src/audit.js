// Dependency audit script — run in CI or locally.
const { execSync } = require("child_process");

function run(cmd) {
  try {
    return execSync(cmd, { encoding: "utf8", stdio: "pipe" });
  } catch (e) {
    return e.stdout || e.message;
  }
}

console.log("=== npm audit ===");
const audit = run("npm audit --json 2>/dev/null || npm audit");
try {
  const data = JSON.parse(audit);
  const vulns = data.metadata?.vulnerabilities || {};
  console.log("Vulnerabilities:", JSON.stringify(vulns));
  if ((vulns.high || 0) + (vulns.critical || 0) > 0) {
    console.error("FAIL: high/critical vulnerabilities found");
    process.exit(1);
  }
} catch {
  console.log(audit);
}

console.log("\n=== Checking for postinstall scripts ===");
const pkgs = run("npm ls --all --json 2>/dev/null");
try {
  const tree = JSON.parse(pkgs);
  const risky = [];
  function walk(deps, path = []) {
    for (const [name, info] of Object.entries(deps || {})) {
      const p = [...path, name];
      if (info.scripts?.postinstall || info.scripts?.preinstall) {
        risky.push(p.join(" > "));
      }
      if (info.dependencies) walk(info.dependencies, p);
    }
  }
  walk(tree.dependencies);
  if (risky.length) {
    console.log("Packages with install scripts:");
    risky.forEach(p => console.log("  " + p));
  } else {
    console.log("No postinstall/preinstall scripts found.");
  }
} catch (e) {
  console.log("Could not parse dependency tree:", e.message);
}

console.log("\n=== Checking for exact versions ===");
const pkg = require("./package.json");
const loose = [];
for (const [name, ver] of Object.entries({...pkg.dependencies, ...pkg.devDependencies})) {
  if (ver.startsWith("^") || ver.startsWith("~") || ver === "latest" || ver === "*") {
    loose.push(`${name}: ${ver}`);
  }
}
if (loose.length) {
  console.log("Loose version ranges (consider pinning):");
  loose.forEach(l => console.log("  " + l));
} else {
  console.log("All versions are exact.");
}
