// Publish a new update to the update server
// Usage: node scripts/publish-update.js <path-to-dist-folder>

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const UPDATES_DIR = path.join(__dirname, "..", "updates");
const distDir = process.argv[2];

if (!distDir || !fs.existsSync(distDir)) {
  console.error("Usage: node publish-update.js <dist-folder>");
  process.exit(1);
}

function sha512Base64(filePath) {
  const hash = crypto.createHash("sha512");
  hash.update(fs.readFileSync(filePath));
  return hash.digest("base64");
}

// Find latest.yml or latest-mac.yml in dist
const ymlFiles = fs.readdirSync(distDir).filter(f => f.startsWith("latest"));

ymlFiles.forEach(ymlFile => {
  const ymlPath = path.join(distDir, ymlFile);
  const content = fs.readFileSync(ymlPath, "utf8");

  // Parse simple YAML (electron-builder format)
  const versionMatch = content.match(/version:\s*(.+)/);
  const filesMatch = content.match(/files:\n((?:\s+-.*\n)+)/);
  const pathMatch = content.match(/path:\s*(.+)/);
  const shaMatch = content.match(/sha512:\s*(.+)/);

  if (!versionMatch) {
    console.error(`Could not parse ${ymlFile}`);
    return;
  }

  const version = versionMatch[1].trim();
  const fileName = pathMatch ? pathMatch[1].trim() : null;
  const sha512 = shaMatch ? shaMatch[1].trim() : null;

  console.log(`Publishing ${ymlFile} v${version}`);

  // Copy yml to updates dir
  fs.copyFileSync(ymlPath, path.join(UPDATES_DIR, ymlFile));

  // Copy the actual update file if it exists
  if (fileName) {
    const srcFile = path.join(distDir, fileName);
    const destFile = path.join(UPDATES_DIR, fileName);
    if (fs.existsSync(srcFile)) {
      fs.copyFileSync(srcFile, destFile);
      console.log(`  Copied: ${fileName}`);
    } else {
      console.warn(`  Warning: ${fileName} not found in dist`);
    }
  }

  // Copy blockmap if exists
  const blockmap = fileName + ".blockmap";
  const blockmapSrc = path.join(distDir, blockmap);
  const blockmapDest = path.join(UPDATES_DIR, blockmap);
  if (fs.existsSync(blockmapSrc)) {
    fs.copyFileSync(blockmapSrc, blockmapDest);
    console.log(`  Copied: ${blockmap}`);
  }
});

console.log("\nUpdate published to:", UPDATES_DIR);
console.log("Restart server to serve new files.");
