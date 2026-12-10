// Update server — serves latest.yml and update files per channel
const http = require("http");
const fs = require("fs");
const path = require("path");

const UPDATES_DIR = path.join(__dirname, "..", "updates");
const PORT = process.env.PORT || 3000;

const MIME_TYPES = {
  ".yml": "text/yaml",
  ".yaml": "text/yaml",
  ".exe": "application/octet-stream",
  ".zip": "application/zip",
  ".dmg": "application/x-apple-diskimage",
  ".AppImage": "application/octet-stream",
  ".deb": "application/vnd.debian.binary-package",
  ".rpm": "application/x-rpm",
  ".blockmap": "application/octet-stream",
};

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent(req.url.split("?")[0]);
  const parts = urlPath.split("/").filter(Boolean);

  // /myapp/stable/latest.yml or /myapp/beta/latest.yml
  if (parts.length < 3 || parts[0] !== "myapp") {
    res.writeHead(404);
    res.end("Not found");
    return;
  }

  const channel = parts[1]; // stable or beta
  const fileName = parts[2] || "latest.yml";
  const filePath = path.join(UPDATES_DIR, channel, fileName);

  if (!filePath.startsWith(UPDATES_DIR)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  if (!fs.existsSync(filePath)) {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end(`Not found: ${channel}/${fileName}`);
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
  console.log(`${req.method} ${req.url} → ${channel}/${fileName}`);
});

// Create channel directories
["stable", "beta"].forEach(ch => {
  const dir = path.join(UPDATES_DIR, ch);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Update server on http://localhost:${PORT}`);
  console.log(`Channels: stable, beta`);
  console.log(`Test: curl http://localhost:${PORT}/myapp/stable/latest.yml`);
});
