-- جلسه ۹۰ — Capstone: Text Adventure Game
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. package.path

local World = require("world")
local Parser = require("parser")

print("=== Text Adventure ===")
print("Commands: look, go <dir>, take <item>, inventory, help, quit\n")

local world = World.new()
local parser = Parser.new()
local player = {
  room = "start",
  inventory = {},
}

local function showRoom()
  local room = world:getRoom(player.room)
  print("\n=== " .. room.name .. " ===")
  print(room.description)
  
  -- items in room
  local items = world:getItems(player.room)
  if #items > 0 then
    io.write("Items: ")
    for i, item in ipairs(items) do
      io.write(item.name .. (i < #items and ", " or ""))
    end
    print()
  end
  
  -- exits
  io.write("Exits: ")
  local first = true
  for dir, _ in pairs(room.exits) do
    if not first then io.write(", ") end
    io.write(dir)
    first = false
  end
  print("\n")
end

showRoom()

-- scripted commands for demo
local commands = {
  "look",
  "inventory",
  "go north",
  "take key",
  "inventory",
  "go east",
  "look",
  "take sword",
  "inventory",
  "go south",
  "go west",
  "quit",
}

for _, cmd in ipairs(commands) do
  print("> " .. cmd)
  local action, arg = parser:parse(cmd)
  
  if action == "quit" then
    print("Thanks for playing!")
    break
  elseif action == "look" then
    showRoom()
  elseif action == "inventory" then
    if #player.inventory == 0 then
      print("Your inventory is empty.")
    else
      print("You are carrying:")
      for _, item in ipairs(player.inventory) do
        print("  - " .. item.name .. ": " .. item.description)
      end
    end
  elseif action == "go" then
    local room = world:getRoom(player.room)
    if room.exits[arg] then
      player.room = room.exits[arg]
      showRoom()
    else
      print("You can't go " .. arg .. ".")
    end
  elseif action == "take" then
    local item = world:takeItem(player.room, arg)
    if item then
      table.insert(player.inventory, item)
      print("You took the " .. item.name .. ".")
    else
      print("There's no " .. arg .. " here.")
    end
  elseif action == "help" then
    print("Commands: look, go <dir>, take <item>, inventory, help, quit")
  else
    print("Unknown command. Type 'help' for options.")
  end
end

print("\nSESSION90-OK")
