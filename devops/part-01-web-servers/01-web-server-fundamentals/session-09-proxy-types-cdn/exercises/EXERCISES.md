# تمرین‌های جلسهٔ ۹

## آسان

### ۱. headerها
در لاب، `X-Forwarded-For` را ببینید — چرا مهم است که backend IP واقعی client را ببیند؟

### ۲. balance algorithms
`least_conn` را در upstream امتحان کنید — تفاوت با round_robin چیست؟

## متوسط

### ۳. sticky sessions
`ip_hash` را فعال کنید — با ۲ curl از IPهای مختلف (یکی با `--interface` یا از دو container) تست کنید.

### ۴. health check
backend-a را stop کنید و ببینید nginx چه می‌کند — آیا passive health check دارد؟

## سخت

### ۵. buffering
یک endpoint کند بسازید و `proxy_buffering off` را تست کنید — چه فرقی می‌کند؟
