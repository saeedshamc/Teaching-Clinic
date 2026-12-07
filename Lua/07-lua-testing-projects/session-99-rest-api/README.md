# جلسه ۱۰۱ — پروژه ۶: REST API

## اهداف یادگیری
- HTTP server در Lua
- routing و middleware
- JSON request/response
- authentication
- validation

## پیش‌نیازها
- جلسه‌های ۱ تا ۱۰۰

## صورت مسئله

یک REST API بسازید که:
- users CRUD endpoints
- posts CRUD endpoints
- JWT-like authentication
- request validation
- error handling استاندارد
- rate limiting

## گزینه‌ها

| فریمورک | توضیح |
|---|---|
| **lapis** | فریمورک کامل Lua (مثل Sinatra) |
| **pegasus.lua** | سبک و سریع |
| **raw luasocket** | کنترل کامل |

## کد این جلسه

`code/router.lua` — mini router.
`code/api.lua` — REST endpoints.
`code/server.lua` — HTTP server (socket).
`code/main.lua` — دمو.
