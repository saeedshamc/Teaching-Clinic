# پاسخ‌ها

## آسان
1. `npm start` → Run Benchmark → نتایج در کنسول و UI
2. `simulateLoad()` را با `items.length = 10000` تغییر دهید

## متوسط
3. ```js
   // ساخت و حذف
   for (let i = 0; i < 1000; i++) {
     const el = document.createElement('div');
     document.body.appendChild(el);
     el.remove(); // cleanup
   }
   // چک کنید heap بعد از GC
   ```
4. ```js
   const sqlite = lazyRequire('better-sqlite3', () => require('better-sqlite3'));
   // فقط وقتی واقعاً نیاز داشتید require می‌شود
   ```

## سخت
5. ```js
   setInterval(() => {
     const mem = process.memoryUsage();
     console.log(`[${new Date().toISOString()}] RSS: ${Math.round(mem.rss/1048576)}MB`);
   }, 30000);
   ```
6. در CI: `npm run bench` → parse JSON output → check budgets
