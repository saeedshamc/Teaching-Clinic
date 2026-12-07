# پاسخ تمرین‌های جلسه ۴۷

## آسان
```lua
local function makeCounter()
  local count = 0
  return {
    inc = function() count = count + 1 end,
    get = function() return count end,
  }
end
```

### ۲. _ convention
```lua
setmetatable({_x=1}, {
  __newindex = function(t,k,v)
    if k:sub(1,1) == "_" then error("private") end
    rawset(t,k,v)
  end
})
```

## متوسط
```lua
-- bank account با history مثل code/main.lua
-- read-only: __newindex = error
```

## سخت
```lua
-- combine: closure + metatable
-- observer: notify on state change
```
