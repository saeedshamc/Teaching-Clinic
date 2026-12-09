# پاسخ‌ها

## آسان
1. ```js
   const s = fs.statfsSync(os.homedir());
   diskFreeGB: (s.bavail * s.bsize / 1073741824).toFixed(1)
   ```
2. `else if (upper.includes("DEBUG")) stats.debug++` + فیلد `debug: 0` در stats.

## متوسط
3. `Worker` pool: N worker، هر کدام یک فایل؛ `parentPort` message شامل index.
4. `setTimeout(()=>{child.kill();reject(new Error('timeout'))},30000)` در main.js.

## سخت
5. `sharp` یا wasm-build از `libvips`؛ یا `wasm-opt` + Emscripten.
6. `performance.now()` قبل/بعد هر invoke؛ انتظار می‌رود worker و utilityProcess مشابه باشند و child_process کندتر (spawn overhead).
