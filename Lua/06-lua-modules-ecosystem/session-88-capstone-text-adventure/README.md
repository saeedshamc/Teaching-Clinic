# جلسه ۹۰ — Capstone: Text Adventure Game

## اهداف یادگیری
- state machine برای game logic
- parser برای natural language input
- inventory system
- room/location system
- save/load game

## پیش‌نیازها
- جلسه‌های ۱ تا ۸۹

## معماری

```
game/
├── main.lua       — game loop
├── parser.lua     — command parser
├── world.lua      — rooms و connections
├── items.lua      — item definitions
└── player.lua     — player state
```

## کد این جلسه

`code/main.lua` — playable text adventure.
`code/parser.lua` — command parser.
`code/world.lua` — world definition.
`project/solution/` — نسخهٔ کامل با save/load.
