// Release automation script — run after electron-builder
const { execSync } = require("child_process");
const path = require("path");
const fs = require("fs");

const distDir = path.join(__dirname, "..", "dist");

function notarizeMac() {
  if (process.platform !== "darwin") {
    console.log("Notarization only runs on macOS");
    return;
  }

  const dmgFiles = fs.readdirSync(distDir).filter(f => f.endsWith(".dmg"));
  dmgFiles.forEach(dmg => {
    const dmgPath = path.join(distDir, dmg);
    console.log(`Notarizing: ${dmg}`);
    try {
      execSync(
        `xcrun notarytool submit "${dmgPath}" --apple-id "${process.env.APPLE_ID}" --password "${process.env.APPLE_APP_SPECIFIC_PASSWORD}" --team-id "${process.env.APPLE_TEAM_ID}" --wait`,
        { stdio: "inherit" }
      );
      execSync(`xcrun stapler staple "${dmgPath}"`, { stdio: "inherit" });
      console.log(`Notarized and stapled: ${dmg}`);
    } catch (e) {
      console.error(`Notarization failed for ${dmg}:`, e.message);
    }
  });
}

function verifyAll() {
  const files = fs.readdirSync(distDir);
  files.forEach(file => {
    const filePath = path.join(distDir, file);
    const stat = fs.statSync(filePath);
    console.log(`${file}: ${(stat.size / 1024 / 1024).toFixed(1)}MB`);
  });
}

if (require.main === module) {
  console.log("=== Release Post-Processing ===");
  notarizeMac();
  verifyAll();
  console.log("=== Done ===");
}

module.exports = { notarizeMac, verifyAll };
