# جلسه ۷۶ — LuaRocks: مدیریت پکیج‌های Lua

## اهداف یادگیری
- LuaRocks چیست و چرا مهم است
- نصب و استفاده از luarocks
- نصب پکیج‌های محبوب (busted، luasocket و ...)
- ساخت و انتشار rock خودتان

## پیش‌نیازها
- Lua نصب‌شده (۵.۴)

## LuaRocks چیست؟

LuaRocks مدیر پکیج رسمی Lua است — معادل npm برای Node.js یا pip برای Python.

```bash
# نصب luarocks
# ویندوز: معمولاً همراه LuaInstaller می‌آید
luarocks --version

# نصب پکیج
luarocks install busted
luarocks install luasocket

# لیست پکیج‌ها
luarocks list

# جستجو
luarocks search json
```

## پکیج‌های محبوب این دوره

| پکیج | کاربرد |
|---|---|
| `busted` | فریمورک تست |
| `luasocket` | شبکه (TCP/UDP/HTTP) |
| `lua-cjson` | JSON سریع (C) |
| `inspect` | چاپ جداول تو در تو |
| `argparse` | پارس آرگومان CLI |
| `penlight` | utilityها (paths, config) |
| `luv` | libuv bindings (async) |

## ساخت rock خودتان

`myrock-1.0-1.rockspec`:
```lua
package = "myrock"
version = "1.0-1"
source = { url = "git://github.com/user/myrock.git" }
description = { summary = "My rock", license = "MIT" }
dependencies = { "lua >= 5.4" }
build = {
  type = "builtin",
  modules = { ["myrock"] = "myrock.lua" }
}
```

```bash
luarocks make myrock-1.0-1.rockspec
luarocks install myrock 1.0-1
```

## کد این جلسه

`code/main.lua` — استفاده از ماژول‌های نصب‌شده و شبیه‌سازی luarocks.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
