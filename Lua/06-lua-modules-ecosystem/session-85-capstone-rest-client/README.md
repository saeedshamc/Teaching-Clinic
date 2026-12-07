# جلسه ۸۷ — Capstone: REST Client با luasocket

## اهداف یادگیری
- TCP socket با luasocket
- HTTP request/response
- JSON encode/decode
- headers و status codes
- error handling

## پیش‌نیازها
- جلسه‌های ۱ تا ۸۶
- `luarocks install luasocket`

## HTTP با luasocket

```lua
local http = require("socket.http")

-- GET
local body, code, headers, status = http.request("http://example.com")

-- POST
local req = {
  url = "http://api.example.com/data",
  method = "POST",
  headers = {["Content-Type"] = "application/json"},
  source = ltn12.source.string('{"key":"value"}')
}
local resp = http.request(req)
```

## ساختار کامل client

```lua
local Client = {}
function Client.new(baseURL) ... end
function Client:get(path) ... end
function Client:post(path, data) ... end
function Client:put(path, data) ... end
function Client:delete(path) ... end
```

## کد این جلسه

`code/http_client.lua` — REST client کامل (با fallback بدون socket).
`code/main.lua` — دمو با mock server.
`project/solution/` — نسخهٔ نهایی با real HTTP.
