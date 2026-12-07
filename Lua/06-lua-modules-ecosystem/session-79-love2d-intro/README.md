# جلسه ۸۱ — LÖVE2D مقدمه

## اهداف یادگیری
- LÖVE2D چیست (فریمورک بازی با Lua)
- ساختار پروژهٔ LÖVE
- game loop: love.load/update/draw
- coordinate system و state management

## پیش‌نیازها
- جلسه‌های ۱ تا ۸۰

## LÖVE2D چیست؟

فریمورک بازی ۲بعدی متن‌باز که با Lua نوشته شده. بازی‌های معروفی مثل.move، Doki Doki Literature Club با آن ساخته شده‌اند.

## نصب

1. دانلود از https://love2d.org
2. پروژه را در پوشه‌ای با `main.lua` بسازید
3. اجرا: `love .` یا drag & drop پوشه روی love.exe

## ساختار پروژه

```
mygame/
├── main.lua          -- نقطهٔ ورود
├── conf.lua          -- تنظیمات (اختیاری)
└── libs/             -- کتابخانه‌ها
```

## Game Loop

```lua
function love.load()
  -- یک بار در شروع: بارگذاری assetها، state اولیه
end

function love.update(dt)
  -- هر فریم: منطق بازی، input، physics
  -- dt = delta time (ثانیه از فریم قبل)
end

function love.draw()
  -- هر فریم: رسم — love.graphics.*
end
```

## Callbackهای دیگر

```lua
function love.keypressed(key) end
function love.mousepressed(x, y, button) end
function love.resize(w, h) end
function love.quit() return true end
```

## مختصات

- origin در **بالا-چپ** است (0,0)
- x به راست، y به پایین افزایش می‌یابد
- `love.graphics.print(text, x, y)` برای متن
- `love.graphics.rectangle(mode, x, y, w, h)` برای شکل

## کد این جلسه

`code/main.lua` — شبیه‌سازی game loop بدون LÖVE (قابل اجرا با lua).
`love/` — فایل‌های واقعی LÖVE برای اجرا در love2d.
`project/solution/` — نسخهٔ کامل.
