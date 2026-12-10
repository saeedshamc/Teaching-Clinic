// Publish update to server
// Usage: node scripts/publish-update.js <dist-folder> <channel>

const fs = require("fs");
const path = require("path");

const UPDATES_DIR = path.join(__dirname, "..", "src", "updates");
const distDir = process.argv[2];
const channel = process.argv[3] || "stable";

if (!distDir || !fs.existsSync(distDir)) {
  console.error("Usage: node publish-update.js <dist-folder> [channel]");
  process.exit(1);
}

const targetDir = path.join(UPDATES_DIR, channel);
fs.mkdirSync(targetDir, { recursive: true });

// Copy all latest*.yml and associated files
const files = fs.readdirSync(distDir).filter(f =>
  f.startsWith("latest") || f.endsWith(".exe") || f.endsWith(".zip") || f.endsWith(".dmg") ||
  f.endsWith(".AppImage") || f.endsWith(".deb") || f.endsWith(".rpm") || f.endsWith(".blockmap")
);

files.forEach(file => {
  const src = path.join(distDir, file);
  const dest = path.join(targetDir, file);
  fs.copyFileSync(src, dest);
  console.log(`Published: ${channel}/${file}`);
});

console.log(`\nUpdate published to ${targetDir}`);
