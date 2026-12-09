// جلسه ۹ — Buffer operations
// اجرا: node src/buffer.js

console.log("=== Buffer Demo ===\n");

// ساخت Buffer
const buf1 = Buffer.from("Hello World");
const buf2 = Buffer.alloc(10); // 10 بایت صفر
const buf3 = Buffer.allocUnsafe(10); // بدون zero-fill

console.log(`buf1: ${buf1.toString()}`);
console.log(`buf2: ${buf2.toString()} (length: ${buf2.length})`);
console.log(`buf3 length: ${buf3.length}`);

// Encoding
console.log(`\nEncodings:`);
console.log(`  utf8: ${buf1.toString("utf8")}`);
console.log(`  hex: ${buf1.toString("hex")}`);
console.log(`  base64: ${buf1.toString("base64")}`);
console.log(`  latin1: ${buf1.toString("latin1")}`);

// ساخت از hex و base64
const fromHex = Buffer.from("48656c6c6f", "hex");
const fromBase64 = Buffer.from("SGVsbG8=", "base64");
console.log(`\nFrom hex: ${fromHex.toString()}`);
console.log(`From base64: ${fromBase64.toString()}`);

// خواندن/نوشتن اعداد
const numBuf = Buffer.alloc(8);
numBuf.writeUInt32LE(12345, 0); // 4 bytes در ابتدای
numBuf.writeUInt32LE(67890, 4); // 4 bytes بعدی

console.log(`\nNumber buffer:`);
console.log(`  First: ${numBuf.readUInt32LE(0)}`);
console.log(`  Second: ${numBuf.readUInt32LE(4)}`);
console.log(`  Hex: ${numBuf.toString("hex")}`);

// Float
const floatBuf = Buffer.alloc(4);
floatBuf.writeFloatLE(3.14, 0);
console.log(`  Float: ${floatBuf.readFloatLE(0)}`);

// slice — بدون copy
const bigBuf = Buffer.from("Hello World, this is a long string");
const slice = bigBuf.slice(0, 5);
console.log(`\nSlice: ${slice.toString()}`);
console.log(`Slice is view: ${slice.buffer === bigBuf.buffer}`);

// copy — با copy
const copy = Buffer.alloc(5);
bigBuf.copy(copy, 0, 0, 5);
console.log(`Copy: ${copy.toString()}`);

// concat
const part1 = Buffer.from("Hello ");
const part2 = Buffer.from("World");
const combined = Buffer.concat([part1, part2]);
console.log(`\nConcat: ${combined.toString()}`);

// indexOf
const searchBuf = Buffer.from("World, this");
const index = bigBuf.indexOf(searchBuf);
console.log(`Index of "World, this": ${index}`);

// includes
console.log(`Includes "long": ${bigBuf.includes("long")}`);

// compare
const a = Buffer.from("abc");
const b = Buffer.from("abd");
console.log(`Compare "abc" vs "abd": ${a.compare(b)}`);

// swap16 — برای endianness
const endianBuf = Buffer.from([0x01, 0x02, 0x03, 0x04]);
console.log(`\nBefore swap: ${endianBuf.toString("hex")}`);
endianBuf.swap16();
console.log(`After swap16: ${endianBuf.toString("hex")}`);

console.log("\nSESSION-09-BUFFER-OK");
