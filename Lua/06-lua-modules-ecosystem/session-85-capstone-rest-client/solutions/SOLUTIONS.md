# پاسخ تمرین‌های جلسه ۸۷

## آسان
```lua
local client = Client.new("http://api.test", mockHttp)
client:get("/users")
```

### ۲. HTTP methods
```lua
client:get(path)
client:post(path, data)
client:put(path, data)
client:delete(path)
```

## متوسط
```lua
function Client:withRetry(fn, max)
  for i = 1, max do
    local ok, r = pcall(fn)
    if ok then return r end
  end
end
```

## سخت
```lua
-- pagination: follow "next" links
-- rate limit: token bucket
```
