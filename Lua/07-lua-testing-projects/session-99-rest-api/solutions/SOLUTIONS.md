# پاسخ تمرین‌های جلسه ۱۰۱

## آسان
```lua
router:get("/api/status", function(req, res)
  res:json({status="ok"})
end)
```

### ۲. Middleware
```lua
router:use(function(req)
  if not req.headers.Authorization then
    return {status=401, body='{"error":"auth required"}'}
  end
end)
```

## سخت
```lua
-- pagination: ?page=1&limit=10
-- rate limit: token bucket per IP
```
