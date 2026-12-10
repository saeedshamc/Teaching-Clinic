# پروژه ۰۵ — چت real-time

اپ چت ساده با Server Actions برای ارسال پیام و polling (refetchInterval) برای دریافت پیام‌های جدید. بدون WebSocket — ساده و قابل اجرا.

## اجرا
```bash
npm install
npm run dev
```

## نکته
در production از WebSocket (Socket.io یا Ably) یا Server-Sent Events استفاده کنید. اینجا polling برای سادگی است.
