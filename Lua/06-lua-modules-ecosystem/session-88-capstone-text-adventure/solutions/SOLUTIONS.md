# پاسخ تمرین‌های جلسه ۹۰

## آسان
```lua
-- اتاق جدید در world.lua
self.rooms.cellar = {
  name = "Cellar",
  description = "A dark cellar.",
  exits = {up = "start"},
}
-- اتصال: self.rooms.start.exits.down = "cellar"
```

### ۲. Save/Load
```lua
function saveGame(player, world)
  local f = io.open("save.txt", "w")
  f:write(player.room)
  for _, item in ipairs(player.inventory) do
    f:write("\nitem:" .. item.name)
  end
  f:close()
end
```

## سخت
```lua
-- NPC: dialog tree با state
-- combat: hp, attack, defend commands
```
