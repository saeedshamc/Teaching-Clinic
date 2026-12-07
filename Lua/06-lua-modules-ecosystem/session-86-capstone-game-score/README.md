# جلسه ۸۸ — Capstone: Game Score Manager (LÖVE)

## اهداف یادگیری
- persistent storage با love.filesystem
- high score system
- save/load game state
- statistics tracking

## پیش‌نیازها
- جلسه‌های ۱ تا ۸۷

## love.filesystem

```lua
-- نوشتن
local file = love.filesystem.newFile("save.txt", "w")
file:write("data")
file:close()

-- خواندن
local file = love.filesystem.newFile("save.txt", "r")
local data = file:read()
file:close()

-- append
local file = love.filesystem.newFile("log.txt", "a")
```

## ساختار

```
savegame/
├── scores.json    — high scores
├── settings.json  — game settings
├── save1.json     — save slot 1
└── save2.json     — save slot 2
```

## کد این جلسه

`code/score_manager.lua` — score system کامل.
`code/main.lua` — دمو با شبیه‌سازی LÖVE filesystem.
`love/main.lua` — نسخهٔ واقعی LÖVE.
