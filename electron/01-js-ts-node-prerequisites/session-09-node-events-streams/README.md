# جلسه ۹ — Node.js: events، streams، buffers

## اهداف یادگیری
- EventEmitter — سیستم event در Node.js
- Streams عمیق: Readable، Writable، Transform، Duplex
- Buffer برای binary data
- `process.nextTick` و `setImmediate`
- Event loop basics
- Practical: file processing با streams

## پیش‌نیازها
- جلسه ۸: fs، path، process

## مدت زمان پیشنهادی
۶۰–۷۵ دقیقه

## EventEmitter

Node.js در هسته‌اش event-driven است. `EventEmitter` کلاس پایه برای تمام eventهاست.

```js
const { EventEmitter } = require("events");

class MyEmitter extends EventEmitter {}

const emitter = new MyEmitter();

// گوش دادن به event
emitter.on("greet", (name) => {
  console.log(`Hello ${name}!`);
});

// یک‌بار اجرا
emitter.once("welcome", () => {
  console.log("Welcome!");
});

// emit کردن event
emitter.emit("greet", "Ali");
emitter.emit("welcome");

// حذف listener
const handler = (data) => console.log(data);
emitter.on("data", handler);
emitter.off("data", handler);  // یا removeListener

// max listeners
emitter.setMaxListeners(20);
```

### متدهای EventEmitter

| متد | کاربرد |
|---|---|
| `on(event, fn)` | گوش دادن |
| `once(event, fn)` | فقط یک‌بار |
| `off(event, fn)` | حذف listener |
| `emit(event, ...args)` | emit کردن |
| `listeners(event)` | لیست listenerها |
| `listenerCount(event)` | تعداد listenerها |
| `prependListener` | اضافه کردن به اول |

## Streams عمیق

### چهار نوع Stream

```
Readable → [Transform] → Writable
                ↓
            Duplex (هر دو)
```

| نوع | کاربرد | مثال |
|---|---|---|
| Readable | خواندن داده | `fs.createReadStream` |
| Writable | نوشتن داده | `fs.createWriteStream` |
| Transform | تغییر داده | `zlib.createGzip` |
| Duplex | هر دو | `net.Socket` |

### Readable Stream

```js
const { Readable } = require("stream");

// ساخت Readable سفارشی
const readable = new Readable({
  read() {
    this.push("chunk of data\n");
    this.push(null); // پایان stream
  }
});

readable.on("data", (chunk) => {
  console.log(`Got: ${chunk}`);
});

readable.on("end", () => {
  console.log("Stream ended");
});

readable.on("error", (err) => {
  console.error("Stream error:", err);
});
```

### Writable Stream

```js
const { Writable } = require("stream");

const writable = new Writable({
  write(chunk, encoding, callback) {
    console.log(`Writing: ${chunk}`);
    callback(); // باید صدا زده شود
  }
});

writable.write("Hello\n");
writable.write("World\n");
writable.end();
```

### Transform Stream

```js
const { Transform } = require("stream");

const upperCase = new Transform({
  transform(chunk, encoding, callback) {
    callback(null, chunk.toString().toUpperCase());
  }
});

// استفاده
process.stdin.pipe(upperCase).pipe(process.stdout);
```

### Pipe و Pipeline

```js
const fs = require("fs");
const zlib = require("zlib");

// pipe — ساده ولی error handling ضعیف
fs.createReadStream("file.txt")
  .pipe(zlib.createGzip())
  .pipe(fs.createWriteStream("file.txt.gz"));

// pipeline — error handling درست (توصیه‌شده)
const { pipeline } = require("stream/promises");

await pipeline(
  fs.createReadStream("file.txt"),
  zlib.createGzip(),
  fs.createWriteStream("file.txt.gz")
);
```

## Buffer — Binary Data

Buffer برای کار با binary data (تصویر، فایل‌های binary) استفاده می‌شود.

```js
// ساخت Buffer
const buf1 = Buffer.from("Hello");           // از string
const buf2 = Buffer.alloc(10);               // 10 بایت صفر
const buf3 = Buffer.allocUnsafe(10);         // بدون zero-fill (سریع‌تر)

// تبدیل
console.log(buf1.toString());                // "Hello"
console.log(buf1.toString("hex"));           // "48656c6c6f"
console.log(buf1.toString("base64"));        // "SGVsbG8="

// خواندن/نوشتن
const buf = Buffer.alloc(4);
buf.writeUInt32LE(12345, 0);
console.log(buf.readUInt32LE(0));            // 12345

// slice — بدون copy (memory efficient)
const big = Buffer.from("Hello World");
const slice = big.slice(0, 5);               // "Hello"
console.log(slice.toString());

// concat
const buf4 = Buffer.concat([Buffer.from("Hello "), Buffer.from("World")]);
console.log(buf4.toString());                // "Hello World"
```

## Event Loop و Timing

```js
// process.nextTick — قبل از event loop بعدی
process.nextTick(() => {
  console.log("nextTick");
});

// setImmediate — بعد از event loop فعلی
setImmediate(() => {
  console.log("setImmediate");
});

// setTimeout — بعد از timeout
setTimeout(() => {
  console.log("setTimeout 0");
}, 0);

// ترتیب اجرا:
// 1. process.nextTick
// 2. setImmediate
// 3. setTimeout(0)
```

## Practical: CSV Processor با Streams

```js
const fs = require("fs");
const readline = require("readline");

async function processCSV(filePath) {
  const fileStream = fs.createReadStream(filePath);
  const rl = readline.createInterface({
    input: fileStream,
    crlfDelay: Infinity
  });

  let headers = null;
  let count = 0;

  for await (const line of rl) {
    if (!headers) {
      headers = line.split(",");
      continue;
    }
    const values = line.split(",");
    const row = {};
    headers.forEach((h, i) => row[h] = values[i]);
    count++;
    // process row
  }

  console.log(`Processed ${count} rows`);
}
```

## کد جلسه

`src/eventemitter.js` — EventEmitter examples
`src/streams.js` — streams deep dive
`src/buffer.js` — Buffer operations
`src/csv-processor.js` — practical CSV processing

```bash
node src/eventemitter.js
node src/streams.js
node src/buffer.js
node src/csv-processor.js
```

## خطاهای رایج

| خطا | علت | راه‌حل |
|---|---|---|
| `write after end` | نوشتن بعد از end | check `writableEnded` |
| `Cannot pipe after end` | pipe بعد از end | ترتیب را چک کنید |
| `callback is not a function` | فراموش کردن callback در Transform | همیشه callback را صدا بزنید |
| Buffer deprecated | `new Buffer()` قدیمی | `Buffer.from()` یا `Buffer.alloc()` |

## جمع‌بندی

- EventEmitter برای custom events
- Streams برای داده بزرگ — memory efficient
- Buffer برای binary data
- `pipeline` به‌جای `pipe` برای error handling
- Event loop: `nextTick` → `setImmediate` → `setTimeout`
- **فاز ۱ کامل شد** — جلسه بعد فاز ۲: معماری Electron
