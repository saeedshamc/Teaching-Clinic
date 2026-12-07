# جلسه ۱۰۶ — پروژه ۱۱: WebSocket Client

## اهداف یادگیری
- WebSocket protocol (RFC 6455)
- handshake و frames
- masking و fragmentation
- ping/pong
- close handshake

## پیش‌نیازها
- جلسه‌های ۱ تا ۱۰۵
- HTTP basics

## صورت مسئله

یک WebSocket client در Lua بسازید که:
- handshake HTTP Upgrade انجام دهد
- frames را encode/decode کند
- text و binary messages پشتیبانی کند
- ping/pong و close handling داشته باشد
- reconnect logic داشته باشد

## ساختار

```
websocket/
├── init.lua      -- client اصلی
├── frame.lua     -- frame encode/decode
├── handshake.lua -- HTTP upgrade
└── connection.lua -- socket management
```

## کد این جلسه

`code/websocket/` — client کامل.
`code/mock_server.lua` -- سرور mock.
`code/main.lua` — دمو.
