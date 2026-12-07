# پاسخ تمرین‌های جلسه ۴۶

## آسان
```lua
local function makeSound(a) return a:speak() end
-- کار با هر object دارای speak
```

### ۲. Collection
```lua
local items = {Dog.new(), Cat.new(), Robot.new()}
for _, i in ipairs(items) do print(i:speak()) end
```

## متوسط
```lua
local function safeCall(obj, m, ...)
  if obj[m] then return obj[m](obj, ...) end
  return "not found"
end
```

## سخت
```lua
-- visitor: obj:accept(visitor)
-- strategy: obj:setStrategy(strategy)
```
