-- پروژهٔ جلسه ۹۰ — Mystery Mansion (خلاصه)
-- ساختار کامل: world با ۱۰ اتاق، items، puzzles، NPC

local World = {}
World.__index = World

function World.new()
  return setmetatable({rooms={}, items={}, npcs={}}, World)
end

function World:addRoom(id, def)
  self.rooms[id] = def
end

function World:addItem(roomId, item)
  self.items[roomId] = self.items[roomId] or {}
  table.insert(self.items[roomId], item)
end

function World:addNPC(roomId, npc)
  self.npcs[roomId] = npc
end

-- ... (کد کامل در فایل main.lua)

return World
