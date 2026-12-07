-- parser.lua — Command Parser
local Parser = {}
Parser.__index = Parser

function Parser.new()
  return setmetatable({}, Parser)
end

function Parser:parse(input)
  input = input:lower():gsub("^%s+", ""):gsub("%s+$", "")
  
  -- split into words
  local words = {}
  for word in input:gmatch("%S+") do
    table.insert(words, word)
  end
  
  if #words == 0 then return "help" end
  
  local verb = words[1]
  local object = words[2]
  
  -- normalize
  if verb == "l" or verb == "look" then return "look" end
  if verb == "i" or verb == "inventory" then return "inventory" end
  if verb == "q" or verb == "quit" or verb == "exit" then return "quit" end
  if verb == "h" or verb == "help" or verb == "?" then return "help" end
  
  if verb == "go" or verb == "move" or verb == "walk" then
    if object then return "go", object end
    return "help"
  end
  
  if verb == "take" or verb == "get" or verb == "pick" then
    if object then return "take", object end
    return "help"
  end
  
  if verb == "drop" then
    if object then return "drop", object end
    return "help"
  end
  
  if verb == "use" then
    if object then return "use", object end
    return "help"
  end
  
  if verb == "north" or verb == "n" then return "go", "north" end
  if verb == "south" or verb == "s" then return "go", "south" end
  if verb == "east" or verb == "e" then return "go", "east" end
  if verb == "west" or verb == "w" then return "go", "west" end
  
  return "unknown", input
end

return Parser
