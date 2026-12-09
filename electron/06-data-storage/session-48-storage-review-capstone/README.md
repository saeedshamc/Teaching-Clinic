# جلسه ۴۸ — مرور Storage + Capstone

## اهداف یادگیری
- مرور همهٔ روش‌های storage در Electron
- انتخاب storage مناسب برای هر use case
- ترکیب چند storage در یک اپ
- Capstone: اپ کامل با storage

## پیش‌نیازها
- جلسات ۴۳–۴۷

## مدت زمان پیشنهادی
۷۵ دقیقه

## نقشهٔ راه Storage

| روش | استفاده | حجم | ساختار |
|---|---|---|---|
| electron-store | settings, preferences | کوچک | key-value JSON |
| SQLite | structured data, relations | بزرگ | relational |
| IndexedDB | client-side data | متوسط | object store |
| JSON file | config, export | کوچک | flat/nested |
| safeStorage | secrets, passwords | کوچک | encrypted |
| fs | files, media | هر اندازه | filesystem |

## Capstone — Personal Finance Tracker

اپلیکیشن مدیریت مالی با:
- transactions در SQLite
- budgets در electron-store
- notes در IndexedDB
- export به JSON
- encryption برای sensitive data

## کد جلسه
`src/` — Capstone کامل

```bash
cd src && npm install && npm run rebuild && npm start
```

## جمع‌بندی
- هر storage برای purpose خاص
- ترکیب آن‌ها در یک اپ
- جلسه بعد: فاز ۵ — Networking
