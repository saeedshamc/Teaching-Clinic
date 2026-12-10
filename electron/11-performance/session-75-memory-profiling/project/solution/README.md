# پاسخ پروژه

`services/memory-watchdog.js` در main بسازید که `setInterval` با
`process.memoryUsage()` و `app.getAppMetrics()` کار کند، trend را در
آرایه نگه دارد، و اگر slope مثبت مداوم بود `Notification` بفرستد.
