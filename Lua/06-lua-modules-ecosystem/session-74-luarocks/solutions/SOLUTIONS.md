# پاسخ تمرین‌های جلسه ۷۶

## آسان
```bash
luarocks --version
luarocks list
```

### ۲. جستجو
```bash
luarocks search json
luarocks search http
```

## متوسط
```bash
luarocks install inspect
luarocks install dkjson
```

## سخت
```lua
-- myrock-1.0-1.rockspec
package = "myrock"
version = "1.0-1"
source = { url = "..." }
build = { type = "builtin", modules = { ["myrock"] = "myrock.lua" } }
```
```bash
luarocks make myrock-1.0-1.rockspec
```
