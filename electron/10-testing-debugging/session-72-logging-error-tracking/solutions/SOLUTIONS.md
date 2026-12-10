# پاسخ‌ها

## آسان
1. ```js
   function child(ctx){return{debug:(...a)=>write('debug',ctx,...a),...}}
   ```
2. `getLogPath()` را به `app-YYYY-MM-DD.log` تغییر دهید و در startup چک کنید اگر فایل دیروز است rename کنید.

## متوسط
3. `event.user.ip_address = undefined` یا `delete event.user`
4. `metrics.errorCount++` در captureException + `metrics.get()` برای report

## سخت
5. `fetch(LOG_ENDPOINT, {method:'POST', body: JSON.stringify(entry)})` در logger — با batching.
6. regex `/\b\d{3}[-.]?\d{3}[-.]?\d{4}\b/` برای phone و `/\b[\w.-]+@[\w.-]+\.[a-z]{2,}\b/i` برای email.
