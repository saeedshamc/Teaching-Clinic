# جلسه ۸ — Node.js: fs، path، process

## اهداف یادگیری
- `fs` module برای فایل‌سیستم
- `path` module برای مسیرها
- `process` object برای اطلاعات پروسه
- sync در برابر async file operations
- streams برای فایل‌های بزرگ
- `__dirname` و `__filename`
- environment variables

## پیش‌نیازها
- جلسه ۷: npm و package.json

## مدت زمان پیشنهادی
۶۰ دقیقه

## fs — File System

### Sync vs Async

```js
const fs = require("fs");

// Sync — بلوک می‌کند (فقط برای scriptهای کوچک)
const data = fs.readFileSync("file.txt", "utf8");
fs.writeFileSync("output.txt", "Hello");

// Async — non-blocking (توصیه‌شده برای اپلیکیشن)
fs.readFile("file.txt", "utf8", (err, data) => {
  if (err) throw err;
  console.log(data);
});

// Promise-based (مدرن)
import { readFile, writeFile } from "fs/promises";

const data = await readFile("file.txt", "utf8");
await writeFile("output.txt", "Hello");
```

### عملیات رایج

```js
// خواندن
const content = fs.readFileSync("file.txt", "utf8");
const buffer = fs.readFileSync("image.png"); // Buffer برای binary

// نوشتن
fs.writeFileSync("file.txt", "content");
fs.appendFileSync("file.txt", "more content");

// بررسی وجود
if (fs.existsSync("file.txt")) {
  console.log("File exists");
}

// اطلاعات فایل
const stats = fs.statSync("file.txt");
console.log(`Size: ${stats.size} bytes`);
console.log(`Is directory: ${stats.isDirectory()}`);
console.log(`Modified: ${stats.mtime}`);

// پوشه‌ها
fs.mkdirSync("new-dir", { recursive: true });
fs.readdirSync("."); // لیست فایل‌ها
fs.unlinkSync("file.txt"); // حذف فایل
fs.rmdirSync("empty-dir"); // حذف پوشه خالی
fs.rmSync("dir", { recursive: true, force: true }); // حذف recursive
```

## path — Path Utilities

```js
const path = require("path");

//_join — ساخت مسیر
const filePath = path.join("src", "components", "Button.tsx");
// "src/components/Button.tsx" (در ویندوز: "src\components\Button.tsx")

// resolve — مسیر absolute
const absPath = path.resolve("src", "main.js");
// "D:\project\src\main.js"

// dirname — پوشه والد
console.log(path.dirname("/a/b/c/file.txt")); // "/a/b/c"

// basename — نام فایل
console.log(path.basename("/a/b/c/file.txt")); // "file.txt"
console.log(path.basename("/a/b/c/file.txt", ".txt")); // "file"

// extname — پسوند
console.log(path.extname("file.txt")); // ".txt"

// normalize — تمیز کردن مسیر
console.log(path.normalize("/a/b/../c/./d")); // "/a/c/d"

// isAbsolute
console.log(path.isAbsolute("/a/b")); // true
console.log(path.isAbsolute("a/b")); // false
```

## process — Process Object

```js
// اطلاعات پروسه
console.log(process.pid);           // Process ID
console.log(process.version);       // Node version
console.log(process.platform);      // "win32", "darwin", "linux"
console.log(process.arch);          // "x64", "arm64"

// working directory
console.log(process.cwd());         // Current working directory
process.chdir("/path/to/dir");     // تغییر directory

// environment variables
console.log(process.env.PATH);
console.log(process.env.NODE_ENV);

// exit
process.exit(0);   // موفق
process.exit(1);   // خطا

// argv — آرگومان‌های خط فرمان
console.log(process.argv);
// ["node", "script.js", "arg1", "arg2"]

// stdout/stderr
process.stdout.write("Output\n");
process.stderr.write("Error\n");

// on exit
process.on("exit", (code) => {
  console.log(`Process exiting with code ${code}`);
});

// signals
process.on("SIGINT", () => {
  console.log("Received SIGINT");
  process.exit(0);
});
```

## Streams — برای فایل‌های بزرگ

```js
const fs = require("fs");

// Readable stream
const readStream = fs.createReadStream("large-file.txt", { encoding: "utf8" });

readStream.on("data", (chunk) => {
  console.log(`Received chunk: ${chunk.length} bytes`);
});

readStream.on("end", () => {
  console.log("File reading complete");
});

readStream.on("error", (err) => {
  console.error("Error:", err);
});

// Writable stream
const writeStream = fs.createWriteStream("output.txt");
writeStream.write("Line 1\n");
writeStream.write("Line 2\n");
writeStream.end();

// Pipeline — copy file
const { pipeline } = require("stream/promises");
await pipeline(
  fs.createReadStream("source.txt"),
  fs.createWriteStream("destination.txt")
);
```

## کد جلسه

`src/fs-demo.js` — عملیات فایل‌سیستم
`src/path-demo.js` — path utilities
`src/process-demo.js` — process object
`src/stream-demo.js` — streams

```bash
node src/fs-demo.js
node src/path-demo.js
node src/process-demo.js
node src/stream-demo.js
```

## خطاهای رایج

| خطا | علت | راه‌حل |
|---|---|---|
| `ENOENT: no such file or directory` | فایل وجود ندارد | `fs.existsSync` چک کنید |
| `EACCES: permission denied` | دسترسی ندارید | chmod یا run as admin |
| `Path is not defined` | فراموش کردن require | `const path = require("path")` |
| `__dirname is not defined` | در ESM نیست | `import.meta.dirname` یا `fileURLToPath` |

## جمع‌بندی

- `fs` برای فایل‌سیستم — async ترجیح داده می‌شود
- `path` برای ساخت و مدیریت مسیرها — همیشه از `path.join` استفاده کنید نه `/`
- `process` برای اطلاعات پروسه و environment
- Streams برای فایل‌های بزرگ — memory efficient
- جلسه بعد: Node.js events، streams، buffers
