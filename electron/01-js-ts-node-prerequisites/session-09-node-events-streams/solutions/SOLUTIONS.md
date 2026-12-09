# پاسخ تمرین‌های جلسه ۹

## آسان

### ۱
```js
const { EventEmitter } = require("events");
const emitter = new EventEmitter();

emitter.on("data", (chunk) => console.log(chunk));
emitter.emit("data", "Hello");
emitter.emit("data", "World");
```

### ۲
```js
const buf = Buffer.from("Hello");
console.log(buf.toString("base64")); // SGVsbG8=
```

## متوسط

### ۳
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

### ۴
```js
const fs = require("fs");
const zlib = require("zlib");
const { pipeline } = require("stream/promises");

await pipeline(
  fs.createReadStream("file.txt"),
  zlib.createGzip(),
  fs.createWriteStream("file.txt.gz")
);
```

## سخت

### ۵
```js
const { Duplex } = require("stream");

const duplex = new Duplex({
  read() {
    this.push("data from read side\n");
    this.push(null);
  },
  write(chunk, encoding, callback) {
    console.log(`Write side got: ${chunk}`);
    callback();
  }
});

duplex.on("data", (chunk) => console.log(`Read side: ${chunk}`));
duplex.write("test\n");
duplex.end();
```

### ۶
```js
console.log("Start");

process.nextTick(() => console.log("nextTick"));

setImmediate(() => console.log("setImmediate"));

setTimeout(() => console.log("setTimeout"), 0);

Promise.resolve().then(() => console.log("Promise"));

console.log("End");

// ترتیب:
// Start
// End
// nextTick
// Promise
// setImmediate
// setTimeout
```
