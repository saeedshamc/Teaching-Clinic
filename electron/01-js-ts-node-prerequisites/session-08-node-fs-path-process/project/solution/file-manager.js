// پاسخ پروژه جلسه ۸ — File Manager CLI

import fs from "fs";
import path from "path";
import { pipeline } from "stream/promises";

const args = process.argv.slice(2);
const command = args[0];

function formatSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
  return `${(bytes / 1024 / 1024 / 1024).toFixed(1)} GB`;
}

function list(dir) {
  if (!fs.existsSync(dir)) {
    console.error(`Directory not found: ${dir}`);
    return;
  }

  const files = fs.readdirSync(dir);
  console.log(`Contents of ${dir}:\n`);

  files.forEach((file) => {
    const filePath = path.join(dir, file);
    const stats = fs.statSync(filePath);
    const type = stats.isDirectory() ? "DIR " : "FILE";
    const size = stats.isDirectory() ? "-" : formatSize(stats.size);
    const modified = stats.mtime.toISOString().split("T")[0];
    console.log(`  ${type} ${size.padStart(10)} ${modified}  ${file}`);
  });
}

function read(file) {
  if (!fs.existsSync(file)) {
    console.error(`File not found: ${file}`);
    return;
  }
  const content = fs.readFileSync(file, "utf8");
  console.log(content);
}

function write(file, content) {
  const dir = path.dirname(file);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(file, content);
  console.log(`Written to ${file}`);
}

async function copy(src, dest) {
  if (!fs.existsSync(src)) {
    console.error(`Source not found: ${src}`);
    return;
  }
  await pipeline(fs.createReadStream(src), fs.createWriteStream(dest));
  console.log(`Copied ${src} → ${dest}`);
}

function del(file) {
  if (!fs.existsSync(file)) {
    console.error(`File not found: ${file}`);
    return;
  }
  fs.unlinkSync(file);
  console.log(`Deleted ${file}`);
}

function info(file) {
  if (!fs.existsSync(file)) {
    console.error(`File not found: ${file}`);
    return;
  }
  const stats = fs.statSync(file);
  const filePath = path.parse(file);

  console.log(`File: ${file}`);
  console.log(`  Size: ${formatSize(stats.size)}`);
  console.log(`  Type: ${stats.isDirectory() ? "Directory" : "File"}`);
  console.log(`  Extension: ${filePath.ext || "none"}`);
  console.log(`  Created: ${stats.birthtime.toISOString()}`);
  console.log(`  Modified: ${stats.mtime.toISOString()}`);
  console.log(`  Permissions: ${stats.mode.toString(8)}`);
}

// Commands
switch (command) {
  case "list":
    list(args[1] || ".");
    break;
  case "read":
    read(args[1]);
    break;
  case "write":
    write(args[1], args.slice(2).join(" "));
    break;
  case "copy":
    copy(args[1], args[2]);
    break;
  case "delete":
    del(args[1]);
    break;
  case "info":
    info(args[1]);
    break;
  default:
    console.log("Usage:");
    console.log("  node file-manager.js list <dir>");
    console.log("  node file-manager.js read <file>");
    console.log("  node file-manager.js write <file> <content>");
    console.log("  node file-manager.js copy <src> <dest>");
    console.log("  node file-manager.js delete <file>");
    console.log("  node file-manager.js info <file>");
}

console.log("\nPROJECT-COMPLETE");
