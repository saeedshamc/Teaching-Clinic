# تمرین‌های جلسهٔ ۱۱

## آسان

### ۱. server_name matching
ترتیب match شدن exact/wildcard/regex/default را توضیح دهید.

### ۲. default_server
چرا بدون `default_server` ممکن است سایت اشتباه سرو شود؟

## متوسط

### ۳. regex server_name
یک server block با `server_name ~^api\.(?<sub>.+)\.example\.com$` بنویسید و تست کنید.

### ۴. SNI
چرا TLS نیاز به SNI دارد ولی HTTP ساده نیاز ندارد؟

## سخت

### ۵. cert per vhost
سه vhost با سه cert متفاوت روی یک IP بسازید — آیا شدنی است؟ چه محدودیتی دارد؟
