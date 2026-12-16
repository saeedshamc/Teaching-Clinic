# جلسهٔ ۱۶۶ — AsyncTask و APIهای منسوخ (Deprecated)

## اهداف یادگیری
- فهم AsyncTask و چرا deprecated شد
- APIهای منسوخ دیگر: `AsyncTask`, `HandlerThread` الگوهای قدیمی، `runOnUiThread` overuse
- جایگزین‌های مدرن: coroutines، WorkManager، Executor
- چگونگی تشخیص و migrate کردن کد deprecated

## پیش‌نیازها
- جلسهٔ ۱۶۵ (Fragment/RecyclerView Legacy)
- Coroutines (فاز ۴)

## مدت پیشنهادی: ۷۵ دقیقه

> ⚠️ **Legacy session** — هدف: شناخت الگوهای قدیمی و migrate کردنشان.

## مبحث ۱ — AsyncTask چیست و چرا مُرد؟

```java
// LEGACY — deprecated در API 30
new AsyncTask<Void, Integer, String>() {
    protected String doInBackground(Void... params) { /* background */ }
    protected void onProgressUpdate(Integer... values) { /* UI update */ }
    protected void onPostExecute(String result) { /* UI thread */ }
}.execute();
```

مشکلات fundamental:
1. **leak**: AsyncTask reference به Activity نگه می‌دارد → rotation = crash/leak
2. **no cancellation**: `cancel()` فقط flag می‌گذارد، thread را نمی‌کشد
3. **serial executor**: همهٔ taskها روی یک thread صف می‌کشند
4. **no structured concurrency**: خطاها گم می‌شوند

## مبحث ۲ — جایگزین مدرن: Coroutines

```kotlin
lifecycleScope.launch {
    binding.statusText.text = "Working..."
    for (i in 1..100) {
        delay(20)
        withContext(Dispatchers.Default) { /* heavy work */ }
        binding.progress.progress = i
    }
    binding.statusText.text = "Done!"
}
```

| AsyncTask | Coroutine |
|---|---|
| doInBackground | `withContext(Dispatchers.IO)` |
| onProgressUpdate | `progressFlow.collect {}` یا state update |
| onPostExecute | ادامهٔ همان coroutine روی Main |
| execute() | launch در lifecycleScope |
| cancel flag | `job.cancel()` واقعی |

**نکته کلیدی:** `lifecycleScope` با destroy شدن Activity خودکار cancel می‌شود — leak حل شد.

## مبحث ۳ — کجا WorkManager؟

اگر کار «باید انجام شود حتی اگر اپ بسته شود» (sync، upload) → `WorkManager` نه coroutine. Coroutine فقط تا وقتی اپ foreground است.

## مبحث ۴ — سایر APIهای منسوخ

| Deprecated | جایگزین |
|---|---|
| `AsyncTask` | coroutines / WorkManager |
| `startActivityForResult` | `ActivityResultContracts` |
| `onActivityResult` | `registerForActivityResult` |
| `getSystemService` casting | typed `Context.getSystemService(Class)` |
| `PreferenceManager` | DataStore |
| `org.apache.http` | OkHttp/HttpURLConnection |

## مبحث ۵ — تشخیص کد deprecated در پروژهٔ قدیمی

```bash
./gradlew lint          # lint warningها deprecated APIها را نشان می‌دهد
```

یا در IDE: خط‌خورده + `Alt+Enter` → «Replace with».

## اشتباهات رایج
- استفاده از `Thread {}` + `runOnUiThread` به‌جای coroutine
- `AsyncTask` در کد جدید «چونsample قدیمی همین بود»
- فراموش کردن cancel در `onDestroy`

## جمع‌بندی

`project/solution` همان کار را با `lifecycleScope` + `Dispatchers` انجام می‌دهد — `assembleDebug` موفق. AsyncTask فقط به‌صورت کامنت برای مقایسه آمده.

**جلسهٔ بعدی:** session-167 — Java Interop
