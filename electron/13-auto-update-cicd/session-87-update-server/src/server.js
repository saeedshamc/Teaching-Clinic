// Simple update server — serves latest.yml and update files
const http = require("http");
const fs = require("fs");
const path = require("path");

const UPDATES_DIR = path.join(__dirname, "updates");
const PORT = process.env.PORT || 3000;

// Ensure updates directory exists
if (!fs.existsSync(UPDATES_DIR)) {
  fs.mkdirSync(UPDATES_DIR, { recursive: true });
  console.log(`Created ${UPDATES_DIR}`);
}

const MIME_TYPES = {
  ".yml": "text/yaml",
  ".yaml": "text/yaml",
  ".json": "application/json",
  ".exe": "application/octet-stream",
  ".zip": "application/zip",
  ".dmg": "application/x-apple-diskimage",
  ".AppImage": "application/octet-stream",
  ".deb": "application/vnd.debian.binary-package",
  ".rpm": "application/x-rpm",
  ".blockmap": "application/octet-stream",
};

const server = http.createServer((req, res) => {
  // Parse URL
  const urlPath = decodeURIComponent(req.url.split("?")[0]);
  const fileName = urlPath === "/" ? "latest.yml" : urlPath.slice(1);
  const filePath = path.join(UPDATES_DIR, fileName);

  // Security: prevent path traversal
  if (!filePath.startsWith(UPDATES_DIR)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  if (!fs.existsSync(filePath)) {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end(`Not found: ${fileName}`);
    return;
  }

  const stat = fs.statSync(filePath);
  const ext = path.extname(filePath);

  res.writeHead(200, {
    "Content-Type": MIME_TYPES[ext] || "application/octet-stream",
    "Content-Length": stat.size,
    "Access-Control-Allow-Origin": "*",
    "Cache-Control": "no-cache",
  });

  fs.createReadStream(filePath).pipe(res);
  console.log(`${req.method} ${req.url} → ${fileName} (${(stat.size / 1024).toFixed(0)}KB)`);
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Update server running on http://localhost:${PORT}`);
  console.log(`Serving from: ${UPDATES_DIR}`);
  console.log(`\nTest: curl http://localhost:${PORT}/latest.yml`);
});
