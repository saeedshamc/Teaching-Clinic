# پاسخ تمرین‌های جلسه ۳۸

## آسان
```lua
local mt = {__newindex = function(s,k,v)
  print("set",k,v); rawset(s,k,v)
end}
```

### ۲. Read-only
```lua
__newindex = function(s,k,v)
  if k == "id" then error("read-only") end
  rawset(s,k,v)
end
```

## متوسط
```lua
-- validation مثل code/main.lua
-- computed: parse fullName
```

## سخت
```lua
-- type checking با type validators
-- write-once: if rawget(self,k) then error end
```
