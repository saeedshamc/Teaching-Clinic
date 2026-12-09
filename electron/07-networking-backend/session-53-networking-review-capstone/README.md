# جلسه ۵۳ — مرور Networking + Capstone

## اهداف یادگیری
- مرور همهٔ مباحث شبکه در Electron
- ترکیب HTTP + WebSocket + local server
- offline-first + sync
- Capstone: اپ کامل با networking

## پیش‌نیازها
- جلسات ۴۹–۵۲

## مدت زمان پیشنهادی
۷۵ دقیقه

## نقشهٔ راه Networking

| مبحث | جلسه | نکته |
|---|---|---|
| fetch/net | ۴۹ | renderer vs main |
| WebSocket | ۵۰ | real-time + reconnect |
| Local Server | ۵۱ | Express در main |
| REST/Offline | ۵۲ | offline-first + sync |

## Capstone — Real-time Task Sync

اپلیکیشن task manager با:
- local SQLite برای tasks
- WebSocket برای real-time updates
- Express local server برای API
- offline-first sync
- conflict resolution

## کد جلسه
`src/` — Capstone کامل

```bash
cd src && npm install && npm run rebuild && npm start
```

## جمع‌بندی
- همهٔ networking patterns را ترکیب کنید
- جلسه بعد: فاز ۶ — Native Modules و Security
