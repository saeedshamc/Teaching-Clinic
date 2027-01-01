# تمرین‌های جلسهٔ ۶

## آسان

### ۱. handshake
TCP 3-way handshake را با `tcpdump` یا `tshark` روی loopback ببینید.

### ۲. port check
`ss -tlnp` را داخل container اجرا کنید — چه portهایی listen هستند؟

## متوسط

### ۳. keep-alive proof
`curl -v URL URL` را بزنید و تعداد `Connected to` را بشمارید — چرا یکی است؟

### ۴. socket states
`ss -tn state syn-sent` یا `time-wait` را توضیح دهید.

## سخت

### ۵. timeout tuning
`keepalive_timeout` را به ۵ تغییر دهید و ببینید connection چقدر زود بسته می‌شود.
