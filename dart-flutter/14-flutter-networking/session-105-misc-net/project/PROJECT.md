# پروژه جلسه ۱۰۵ — Real-time Chat

## صورت پروژه
یک اپ چت real-time بسازید که:
1. به `wss://echo.websocket.org` متصل شود (برای تست)
2. پیام‌ها را در UI شبیه چت نمایش دهد (حباب‌های چپ/راست)
3. دکمه‌های «اتصال»، «قطع» و «ارسال» داشته باشد
4. در صورت قطع شدن اتصال، پیام‌ها queue شوند و بعد از reconnect ارسال شوند
5. وضعیت اتصال (متصل/در حال اتصال/قطع) در AppBar نشان داده شود

## راهنمای پیاده‌سازی
- `WebSocketChannel` را در `initState` باز و در `dispose` ببندید
- `channel.stream.listen` برای دریافت پیام‌ها
- `channel.sink.add` برای ارسال
- برای reconnect از `ReconnectableWebSocket` (در SOLUTIONS) ایده بگیرید
