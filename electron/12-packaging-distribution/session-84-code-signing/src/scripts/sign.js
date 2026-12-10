// Manual code signing script — for custom signing scenarios
// Normally electron-builder handles this automatically

const { execSync } = require("child_process");
const path = require("path");
const fs = require("fs");

const distDir = path.join(__dirname, "..", "dist");

function signWindows(exePath) {
  console.log(`Signing Windows: ${exePath}`);
  // Using signtool (Windows SDK)
  try {
    execSync(
      `signtool sign /fd SHA256 /tr http://timestamp.digicert.com /td SHA256 /f "${process.env.CERT_PATH}" /p "${process.env.CERT_PASSWORD}" "${exePath}"`,
      { stdio: "inherit" }
    );
    console.log("Windows signing complete");
  } catch (e) {
    console.error("Windows signing failed:", e.message);
  }
}

function signMac(appPath) {
  console.log(`Signing macOS: ${appPath}`);
  try {
    execSync(
      `codesign --deep --force --verify --verbose --sign "${process.env.MAC_IDENTITY}" --options runtime "${appPath}"`,
      { stdio: "inherit" }
    );
    console.log("macOS signing complete");
  } catch (e) {
    console.error("macOS signing failed:", e.message);
  }
}

function verifySignature(filePath, platform) {
  try {
    if (platform === "win32") {
      execSync(`signtool verify /pa "${filePath}"`, { stdio: "inherit" });
    } else if (platform === "darwin") {
      execSync(`codesign --verify --deep --strict "${filePath}"`, { stdio: "inherit" });
    }
    console.log("Signature verified");
  } catch (e) {
    console.error("Verification failed:", e.message);
  }
}

// Main
if (require.main === module) {
  const platform = process.platform;
  const files = fs.readdirSync(distDir).filter(f =>
    f.endsWith(".exe") || f.endsWith(".app") || f.endsWith(".dmg")
  );

  files.forEach(file => {
    const filePath = path.join(distDir, file);
    if (platform === "win32" && file.endsWith(".exe")) {
      signWindows(filePath);
    } else if (platform === "darwin" && (file.endsWith(".app") || file.endsWith(".dmg"))) {
      signMac(filePath);
    }
  });
}

module.exports = { signWindows, signMac, verifySignature };
