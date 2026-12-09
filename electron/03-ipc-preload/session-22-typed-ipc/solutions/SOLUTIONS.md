# پاسخ‌ها
## آسان
1. `SETTINGS_GET: "settings:get"` در contract + handler در main
2. regex برای phone + optional check
## متوسط
3. `{code:"VALIDATION",field:"age"}` به‌جای string
4. `/** @type {import('./shared/ipc-contract').User} */`
## سخت
5. interface User + type IpcChannels در فایل .d.ts
6. zod schema در renderer برای client-side validation قبل از invoke
