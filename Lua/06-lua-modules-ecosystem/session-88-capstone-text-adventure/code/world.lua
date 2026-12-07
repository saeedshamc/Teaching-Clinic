-- world.lua — World definition
local World = {}
World.__index = World

function World.new()
  local self = setmetatable({}, World)
  self.rooms = {}
  self.items = {}
  self:buildWorld()
  return self
end

function World:buildWorld()
  -- اتاق‌ها
  self.rooms.start = {
    name = "Starting Room",
    description = "You are in a small stone room. A wooden door leads north.",
    exits = {north = "hall"},
  }
  
  self.rooms.hall = {
    name = "Grand Hall",
    description = "A grand hall with pillars. Doors lead east and south.",
    exits = {east = "treasure", south = "start"},
  }
  
  self.rooms.treasure = {
    name = "Treasure Room",
    description = "A room filled with gold and jewels! A door leads west.",
    exits = {west = "hall"},
  }
  
  -- آیتم‌ها
  self.items.start = {
    {name="key", description="An old rusty key"},
  }
  self.items.hall = {
    {name="sword", description="A sharp steel sword"},
  }
  self.items.treasure = {
    {name="crown", description="A golden crown!"},
  }
end

function World:getRoom(id)
  return self.rooms[id]
end

function World:getItems(roomId)
  return self.items[roomId] or {}
end

function World:takeItem(roomId, itemName)
  local items = self.items[roomId]
  if not items then return nil end
  for i, item in ipairs(items) do
    if item.name == itemName then
      table.remove(items, i)
      return item
    end
  end
  return nil
end

return World
