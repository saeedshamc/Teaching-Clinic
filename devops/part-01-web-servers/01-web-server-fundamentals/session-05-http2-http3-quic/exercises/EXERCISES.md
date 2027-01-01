# تمرین‌های جلسهٔ ۵

## آسان

### ۱. ALPN
`openssl s_client -alpn h2` چه خروجی می‌دهد؟

### ۲. http_version
`curl --http2 -w '%{http_version}'` چه عددی برمی‌گرداند؟

## متوسط

### ۳. h2 features
چهار feature اصلی HTTP/2 را بنویسید و یکی را توضیح دهید.

### ۴. HTTP/3
چرا HTTP/3 به UDP نیاز دارد و چه مشکلی را حل می‌کند؟

## سخت

### ۵. config migration
کانفیگ nginx را طوری تغییر دهید که HTTP/2 و یک redirect از HTTP به HTTPS هم داشته باشد.
