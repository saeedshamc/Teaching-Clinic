# پاسخ تمرین‌های جلسه ۸۱

## آسان
```bash
# دانلود LÖVE از love2d.org
love path/to/love/
```

### ۲. تنظیم speed
```lua
speed=200 -- تغییر دهید
```

## متوسط
```lua
-- در love.keypressed
if key == "p" then paused = not paused end
```

## سخت
```lua
-- high score با love.filesystem
local file = love.filesystem.newFile("highscore.txt")
```
