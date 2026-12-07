# جلسه ۵۶ — `require` و ماژول‌ها

## اهداف یادگیری
- `require` و module system
- `package.path`
- ساختار فایل module
- returning values از module

## پیش‌نیازها
- جلسه‌های ۱ تا ۵۵

## `require` چیست؟

`require` فایل `.lua` را لود و execute می‌کند و مقدار return شده را برمی‌گرداند:

```lua
local mymod = require("mymod")  -- mymod.lua را لود می‌کند
```

## `package.path`

Lua در این مسیرها جستجو می‌کند:
```
./?.lua
/usr/local/share/lua/5.4/?.lua
...
```

`?` با نام module جایگزین می‌شود. برای subdirectory: `require("lib.utils")` → `lib/utils.lua`

## ساخت module

فایل `mymod.lua`:
```lua
local M = {}
function M.hello() return "hello" end
return M
```

استفاده:
```lua
local mymod = require("mymod")
print(mymod.hello())
```

## کد این جلسه

`code/main.lua` و `code/mymod.lua` نمونهٔ کامل است.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
