# تمرین‌های جلسهٔ ۸

## آسان

### ۱. رکوردها
برای `example.com` این‌ها را پیدا کنید: A، MX، TXT، NS.

### ۲. TTL
`dig example.com` را دو بار بزنید — TTL در پاسخ دوم چه می‌شود؟

## متوسط

### ۳. CNAME chain
`dig www.github.com` — زنجیرهٔ CNAME را trace کنید تا A record نهایی.

### ۴. hosts trick
در لاب، `/etc/hosts` یا `extra_hosts` را برای `app.lab.test` تنظیم کنید و با curl تست کنید.

## سخت

### ۵. propagation
یک subdomain را در DNS provider تغییر دهید (یا روی lab DNS محلی شبیه‌سازی کنید) — چقدر طول می‌کشد تا resolve جدید دیده شود؟ TTL چه نقشی دارد؟
