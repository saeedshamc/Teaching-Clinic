// File service — uses fs, needs mocking in tests
const fs = require("fs");
const path = require("path");

function readConfig(configPath) {
  try {
    const raw = fs.readFileSync(configPath, "utf8");
    return JSON.parse(raw);
  } catch (e) {
    return { error: e.message };
  }
}

function writeConfig(configPath, data) {
  const dir = path.dirname(configPath);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(configPath, JSON.stringify(data, null, 2));
}

module.exports = { readConfig, writeConfig };
