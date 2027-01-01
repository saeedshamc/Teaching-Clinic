# تمرین‌های جلسهٔ ۷

## آسان

### ۱. cert anatomy
`openssl x509 -in server.crt -noout -text` را ببینید — subject، issuer، SAN، validity.

### ۲. chain
چرا `fullchain.pem` = leaf + intermediates است؟

## متوسط

### ۳. SNI
دو server block با certهای مختلف روی یک IP بسازید — بدون SNI چه می‌شود؟

### ۴. expiry
`openssl x509 -enddate` را چک کنید — چه اتفاقی بعد از expiry می‌افتد؟

## سخت

### ۵. intermediate CA
یک intermediate CA بسازید: root → intermediate → server. چرا این لایه امنیتی است؟
