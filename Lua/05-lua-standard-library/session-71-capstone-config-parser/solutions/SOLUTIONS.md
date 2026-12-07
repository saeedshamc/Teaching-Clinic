# پاسخ تمرین‌های جلسه ۷۱

## آسان
```lua
local cfg = Config.new():parse("debug=true\nport=8080")
print(cfg:get("debug"))  -- true (boolean)
```

### ۲. Type coercion
```lua
-- "true"→true, "123"→123, "'str'"→str
```

## متوسط
```lua
-- env: ${VAR} expansion via os.getenv
-- sections: [server] → server.host
```

## سخت
```lua
-- validation: required + type checks
-- toTable: nested table structure
```
