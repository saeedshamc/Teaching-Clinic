# جلسهٔ مرور — جمع‌بندی دورهٔ Lua

## اهداف این جلسه
- مرور تمام فازهای دوره
- نقشهٔ راه یادگیری
- پروژه‌های پیشنهادی برای تمرین بیشتر
- منابع تکمیلی

## ساختار دوره

| فاز | جلسات | موضوع |
|---|---|---|
| ۰ | ۱–۳ | Setup و اولین اسکریپت |
| ۱ | ۴–۲۰ | مبانی: types، operators، strings، numbers، loops، tables |
| ۲ | ۲۱–۳۵ | توابع و Coroutineها |
| ۳ | ۳۶–۵۵ | OOP با Metatables |
| ۴ | ۵۶–۷۵ | کتابخانهٔ استاندارد و I/O |
| ۵ | ۷۶–۹۵ | اکوسیستم: LuaRocks، busted، LÖVE، C embedding، performance |
| ۶ | ۹۶–۱۱۰ | پروژه‌های نهایی |

## مفاهیم کلیدی که باید مسلط باشید

### ۱. Types و Values
```lua
-- nil, boolean, number, string, table, function, userdata, thread
local t = {1, 2, 3, name="test"}
print(type(t))        --> table
print(type(t.name))   --> string
```

### ۲. Tables — همه‌چیز در Lua
```lua
-- array
local arr = {10, 20, 30}
-- hash
local dict = {a=1, b=2}
-- mixed
local mixed = {1, 2, x="hello"}
-- methods
function dict:describe()
  return self.a + self.b
end
```

### ۳. Functions و Closures
```lua
local function counter()
  local count = 0
  return function()
    count = count + 1
    return count
  end
end
local c = counter()
print(c())  --> 1
print(c())  --> 2
```

### ۴. Metatables — OOP
```lua
local Animal = {}
Animal.__index = Animal
function Animal.new(name)
  return setmetatable({name=name}, Animal)
end
function Animal:speak()
  return self.name .. " makes a sound"
end
```

### ۵. Coroutines
```lua
local co = coroutine.create(function()
  print("start")
  coroutine.yield()
  print("end")
end)
coroutine.resume(co)
coroutine.resume(co)
```

### ۶. Modules
```lua
-- mymodule.lua
local M = {}
function M.hello() return "hi" end
return M

-- main.lua
local mod = require("mymodule")
print(mod.hello())
```

## چک‌لیست مهارت‌ها

- [ ] نوشتن اسکریپت‌های ساده
- [ ] کار با tables (array + hash)
- [ ] تعریف و استفاده از توابع
- [ ] closures و upvalues
- [ ] coroutine برای cooperative multitasking
- [ ] metatables برای OOP
- [ ] inheritance و polymorphism
- [ ] string manipulation و pattern matching
- [ ] file I/O
- [ ] error handling (pcall/xpcall)
- [ ] modules و require
- [ ] تست با busted
- [ ] ساخت پروژهٔ واقعی

## پروژه‌های پیشنهادی برای تمرین

### مبتدی
1. **CLI Todo** — افزودن/حذف/لیست کارها با persistence
2. **Calculator** — parser برای عبارات ریاضی
3. **File organizer** — مرتب‌سازی فایل‌ها بر اساس پسوند

### متوسط
4. **IRC bot** — اتصال به سرور IRC
5. **Static site generator** — Markdown → HTML
6. **REST API client** — درخواست HTTP

### پیشرفته
7. **Game engine** — ECS با LÖVE
8. **WebSocket client** — RFC 6455
9. **Redis client** — RESP protocol
10. **Personal assistant** — ترکیب همهٔ مفاهیم

## منابع تکمیلی

- [Programming in Lua (4th ed.)](https://www.lua.org/pil/) — مرجع رسمی
- [Lua-users wiki](http://lua-users.org/wiki/) — جامعه
- [LuaRocks](https://luarocks.org/) — پکیج‌ها
- [busted](https://lunarmodules.github.io/busted/) — تست
- [LÖVE](https://love2d.org/) — game framework

## نکات نهایی

- Lua در 게임‌ها (WoW, Roblox, Angry Birds)، سیستم‌های embedded، و Neovim استفاده می‌شود
- برای job positions: game development، embedded systems، DevOps tools
- مهارت‌های transferable: problem solving، system design، testing

**تبریک! شما یک Lua developer هستید.** 🎉
