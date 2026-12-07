# پاسخ تمرین‌های جلسه ۶۸

## آسان
```lua
local ok, result = pcall(function() return 1+1 end)
if ok then print(result) else print("error:", result) end
```

### ۲. xpcall
```lua
xpcall(fn, function(err) print("caught:", err); return err end)
```

## متوسط
```lua
-- nested: pcall inside pcall
-- try/catch: return {success=..., value/error=...}
```

## سخت
```lua
-- recovery: fallback value or retry
-- batch: loop with pcall per item, collect failures
```
