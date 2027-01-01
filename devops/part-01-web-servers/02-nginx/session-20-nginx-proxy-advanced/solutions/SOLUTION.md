# راه‌حل تمرین‌های جلسهٔ ۲۰

## ۱. WebSocket handshake
HTTP/1.0 connection را بعد از هر response می‌بندد و semantics حالت‌دار (Upgrade → 101 → persistent bidirectional) را ندارد. Upgrade مکانیسم HTTP/1.1 است؛ بدون آن nginx نمی‌تواند tunnel را نگه دارد.

## ۲. Upgrade headers
`Upgrade` (مقدار واقعی client، معمولاً `websocket`) و `Connection` (مقدار `upgrade`). `Connection` باید دقیقاً upgrade باشد چون nginx/upstream از روی همین header تشخیص می‌دهد connection به tunnel تبدیل شده؛ مقادیر دیگر مثل `keep-alive` یا لیست چندتایی رفتار متفاوتی دارند.

## ۳. buffering
با `on`: nginx پاسخ را در buffer جمع می‌کند و ممکن است تا پر شدن buffer یا پایان upstream صبر کند → client خط‌ها را batch می‌بیند. با `off`: هر byte بلافاصله forward می‌شود → رفتار real-time. (نکتهٔ صادقانه: در لاب ما backend هر ۰.۵s یک event می‌فرستد و تفاوت روی شبکهٔ محلی کوچک است؛ در latency بالا یا eventهای نامنظم تفاوت نمایان‌تر است.)

## ۴. timeouts
WS connection بعد از ۶۰s بدون data از سمت nginx بسته می‌شود (پروتکل WS خودش keepalive ping دارد ولی nginx timeout روی هر read اعمال می‌شود). مقدار مناسب: 3600s یا بیشتر برای long-lived connections. ریسک: connectionهای half-open منابع worker را اشغال می‌کنند — در production آن را با `proxy_send_timeout` و health check متعادل کنید.

## ۵. gRPC
`grpc_pass` فقط config را validate می‌کند؛ برای runtime واقعی به backend با HTTP/2 cleartext (h2c) نیاز است — مثلاً grpc-java یا grpc-go server، یا `nghttp` برای تست. بدون backend واقعی فقط می‌توانید بفهمید directive syntax درست است (`nginx -t` + `nginx -T`). برای lab واقعی: `fullstorydev/grpcurl` یا یک grpc server نمونه + `curl --http2-prior-knowledge`.

## ۶. request buffering
`on` (پیش‌فرض): nginx کل body را در temp file می‌گیرد بعد upstream می‌فرستد → memory/disk مصرف می‌شود، upstream منتظر کامل شدن می‌ماند، ولی upstream protected از slow client می‌شود. `off`: nginx همزمان به upstream forward می‌کند → کم‌مصرف‌تر ولی upstream در برابر slow client آسیب‌پذیر می‌شود. خطرناک وقتی backend نمی‌تواند slow upload را tolerate کند یا connection طولانی upstream را tie-up می‌کند.
