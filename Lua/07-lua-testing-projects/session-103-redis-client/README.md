# جلسه ۱۰۵ — پروژه ۱۰: Redis Client

## اهداف یادگیری
- Redis RESP protocol
- socket communication
- serialization/deserialization
- connection pooling
- pub/sub

## پیش‌نیازها
- جلسه‌های ۱ تا ۱۰۴
- networking basics

## صورت مسئله

یک Redis client در Lua بسازید که:
- RESP protocol را پیاده کند
- دستورات اصلی Redis را پشتیبانی کند
- connection pooling داشته باشد
- pub/sub پشتیبانی کند
- error handling داشته باشد

## ساختار

```
redis/
├── init.lua      -- main client
├── protocol.lua  -- RESP encode/decode
├── connection.lua -- socket management
└── pool.lua      -- connection pool
```

## کد این جلسه

`code/redis/` — client کامل.
`code/mock_server.lua` — سرور mock برای تست.
`code/main.lua` — دمو.
