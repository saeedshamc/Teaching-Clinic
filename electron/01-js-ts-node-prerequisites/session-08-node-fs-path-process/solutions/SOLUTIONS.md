# پاسخ تمرین‌های جلسه ۸

## آسان

### ۱
```js
const path = require("path");
const filePath = path.join(__dirname, "data", "config.json");
const absPath = path.resolve("src", "main.js");
```

### ۲
```js
const fs = require("fs");
if (fs.existsSync("file.txt")) {
  console.log("File exists");
} else {
  console.log("File does not exist");
}
```

## متوسط

### ۳
```js
const fs = require("fs");

function readJSON(filePath) {
  try {
    const content = fs.readFileSync(filePath, "utf8");
    return JSON.parse(content);
  } catch (err) {
    console.error(`Failed to read ${filePath}: ${err.message}`);
    return null;
  }
}

const config = readJSON("config.json");
```

### ۴
```js
// تنظیم متغیر
process.env.MY_API_KEY = "secret123";

// خواندن
const apiKey = process.env.MY_API_KEY;
console.log(`API Key: ${apiKey}`);

// از خط فرمان
// MY_VAR=value node script.js
const myVar = process.env.MY_VAR;
```

## سخت

### ۵
```js
const fs = require("fs");
const { pipeline } = require("stream/promises");

async function copyFileWithProgress(src, dest) {
  const stats = fs.statSync(src);
  const totalBytes = stats.size;
  let copiedBytes = 0;

  const readStream = fs.createReadStream(src);
  const writeStream = fs.createWriteStream(dest);

  readStream.on("data", (chunk) => {
    copiedBytes += chunk.length;
    const percent = ((copiedBytes / totalBytes) * 100).toFixed(1);
    process.stdout.write(`\rProgress: ${percent}%`);
  });

  await pipeline(readStream, writeStream);
  console.log("\nCopy complete!");
}

copyFileWithProgress("source.txt", "dest.txt");
```

### ۶
```js
process.on("SIGINT", () => {
  console.log("Received SIGINT — shutting down gracefully...");

  // cleanup code
  saveState();
  closeConnections();

  process.exit(0);
});

process.on("SIGTERM", () => {
  console.log("Received SIGTERM");
  process.exit(0);
});
```
