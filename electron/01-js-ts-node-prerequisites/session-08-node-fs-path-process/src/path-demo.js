// جلسه ۸ — path module demo
// اجرا: node src/path-demo.js

import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

console.log("=== path Demo ===\n");

// join — ساخت مسیر
const filePath = path.join("src", "components", "Button.tsx");
console.log(`join: ${filePath}`);

// resolve — مسیر absolute
const absPath = path.resolve("src", "main.js");
console.log(`resolve: ${absPath}`);

// dirname — پوشه والد
console.log(`dirname: ${path.dirname("/a/b/c/file.txt")}`);

// basename — نام فایل
console.log(`basename: ${path.basename("/a/b/c/file.txt")}`);
console.log(`basename no ext: ${path.basename("/a/b/c/file.txt", ".txt")}`);

// extname — پسوند
console.log(`extname: ${path.extname("file.txt")}`);
console.log(`extname no ext: ${path.extname("file")}`);

// normalize — تمیز کردن مسیر
console.log(`normalize: ${path.normalize("/a/b/../c/./d")}`);

// isAbsolute
console.log(`isAbsolute "/a/b": ${path.isAbsolute("/a/b")}`);
console.log(`isAbsolute "a/b": ${path.isAbsolute("a/b")}`);

// relative — مسیر نسبی
const from = "/a/b/c";
const to = "/a/b/d/e.txt";
console.log(`relative: ${path.relative(from, to)}`);

// parse — تجزیه مسیر
const parsed = path.parse("/a/b/c/file.txt");
console.log(`\nParsed:`);
console.log(`  root: ${parsed.root}`);
console.log(`  dir: ${parsed.dir}`);
console.log(`  base: ${parsed.base}`);
console.log(`  ext: ${parsed.ext}`);
console.log(`  name: ${parsed.name}`);

// format — ساخت مسیر از parts
const formatted = path.format({
  root: "/",
  dir: "/a/b/c",
  base: "file.txt",
  ext: ".txt",
  name: "file",
});
console.log(`\nFormatted: ${formatted}`);

//sep — جداکننده مسیر
console.log(`\nSeparator: ${path.sep}`);
console.log(`Delimiter: ${path.delimiter}`);

console.log("\nSESSION-08-PATH-OK");
