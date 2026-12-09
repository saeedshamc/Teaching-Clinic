// Generate a simple SBOM (Software Bill of Materials) from package-lock.json
const fs = require("fs");
const path = require("path");

const lockPath = path.join(__dirname, "package-lock.json");
if (!fs.existsSync(lockPath)) {
  console.error("package-lock.json not found. Run npm install first.");
  process.exit(1);
}

const lock = JSON.parse(fs.readFileSync(lockPath, "utf8"));
const components = [];

for (const [name, info] of Object.entries(lock.packages || {})) {
  if (!name) continue; // skip root
  const cleanName = name.replace(/^node_modules\//, "");
  components.push({
    type: "library",
    "bom-ref": `pkg:npm/${cleanName}@${info.version}`,
    name: cleanName,
    version: info.version,
    ...(info.license ? { licenses: [{ license: { id: info.license } }] } : {}),
  });
}

const sbom = {
  bomFormat: "CycloneDX",
  specVersion: "1.5",
  version: 1,
  metadata: {
    timestamp: new Date().toISOString(),
    component: {
      type: "application",
      name: "session-66-supply-chain",
      version: "1.0.0",
    },
  },
  components,
};

fs.writeFileSync(path.join(__dirname, "..", "sbom.json"), JSON.stringify(sbom, null, 2));
console.log(`SBOM written: ${components.length} components`);
