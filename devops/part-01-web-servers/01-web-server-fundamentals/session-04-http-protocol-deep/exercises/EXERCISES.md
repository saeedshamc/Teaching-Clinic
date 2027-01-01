# تمرین‌های جلسهٔ ۴

## آسان

### ۱. status codes
`/status/201` و `/status/301` را تست کنید — چه برمی‌گردد؟

### ۲. headers
با `curl -D -` headerهای response را ببینید — `Content-Type` چیست؟

## متوسط

### ۳. method semantics
چرا GET را برای delete استفاده نمی‌کنیم؟ (به idempotency و prefetch اشاره کنید)

### ۴. keep-alive
`curl -v` را دو بار پشت سر هم بزنید — آیا connection reuse می‌شود؟

## سخت

### ۵. anatomy
یک request کامل POST با JSON body بسازید و با `nc` یا `curl --trace` byte-level ببینید.
