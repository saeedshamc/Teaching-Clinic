// Demonstrates reading files from inside an ASAR archive.
// When running packaged, __dirname points inside app.asar
const path = require("path");
const fs = require("fs");

module.exports = {
  // This file lives inside the asar when packaged
  getAppInfo() {
    const pkgPath = path.join(__dirname, "..", "..", "package.json");
    try {
      const raw = fs.readFileSync(pkgPath, "utf8");
      return JSON.parse(raw);
    } catch (e) {
      return { error: e.message };
    }
  },

  // Check if a path is inside an asar archive
  isInAsar(filePath) {
    return filePath.includes(".asar");
  },

  // List files in the app directory (works inside asar)
  listAppFiles() {
    const appDir = path.join(__dirname, "..");
    try {
      return fs.readdirSync(appDir);
    } catch (e) {
      return [`Error: ${e.message}`];
    }
  },
};
