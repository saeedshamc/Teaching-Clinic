# جلسه ۵۸ — `package.loaded` و Module Management

## اهداف یادگیری
- `package.loaded` برای module cache
- `package.preload` برای embedded modules
- module reload
- `package.searchers` و `package.searchpath`

## پیش‌نیازها
- جلسه‌های ۵۶ و ۵۷

## `package.loaded`

`require` نتیجه را در `package.loaded` ذخیره می‌کند:

```lua
local m = require("mymod")
print(package.loaded["mymod"] == m)  -- true
```

برای reload:
```lua
package.loaded["mymod"] = nil
local m2 = require("mymod")  -- دوباره لود می‌شود
```

## `package.preload`

برای moduleهایی که از فایل نمی‌آیند:

```lua
package.preload["myembedded"] = function()
  return {hello = function() return "hi" end}
end
local m = require("myembedded")
```

## `package.searchpath`

بررسی می‌کند module کجا پیدا می‌شود:
```lua
print(package.searchpath("mymod", package.path))
```

## کد این جلسه

`code/main.lua` مدیریت module را نشان می‌دهد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
