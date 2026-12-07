# جلسه ۳۷ — `__index` برای خواندن property

## اهداف یادگیری
- `__index` به‌صورت table و function
- inheritance با `__index`
- default values
- `rawget` برای bypass

## پیش‌نیازها
- جلسه ۳۶

## `__index` دو شکل دارد

```lua
-- شکل table: fallback lookup
local mt = {__index = {greet = "hello"}}
local t = setmetatable({}, mt)
print(t.greet)  -- "hello"

-- شکل function: dynamic lookup
local mt2 = {__index = function(self, key)
  return "missing: " .. key
end}
```

## زنجیرهٔ `__index`

اگر `__index` خودش table باشد و آن table هم metatable داشته باشد، lookup ادامه می‌یابد — این اساس inheritance در Lua است.

## کد این جلسه

`code/main.lua` هر دو شکل `__index` را نشان می‌دهد.
`project/solution/index_demo.lua` کامل است.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
