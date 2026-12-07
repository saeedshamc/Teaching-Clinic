# جلسه ۱۰۸ — پروژه ۱۳: Game Engine Core

## اهداف یادگیری
- game engine architecture
- ECS (Entity-Component-System)
- game loop
- LÖVE integration
- scene management

## پیش‌نیازها
- جلسه‌های ۱ تا ۱۰۷
- OOP در Lua
- LÖVE basics (جلسه ۷۹)

## صورت مسئله

یک game engine core در Lua بسازید که:
- ECS pattern پیاده کند
- game loop مدیریت کند
- scene system داشته باشد
- physics abstraction داشته باشد
- با LÖVE کار کند

## ساختار

```
engine/
├── init.lua       -- engine اصلی
├── ecs.lua        -- entity/component/system
├── scene.lua      -- scene management
├── loop.lua       -- game loop
└── love_adapter.lua -- LÖVE glue
```

## کد این جلسه

`code/engine/` — engine کامل.
`code/main.lua` — دمو headless.
`love/` — LÖVE version.
