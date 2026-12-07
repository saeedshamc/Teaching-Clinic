-- assistant/parser.lua — Command parser
local Parser = {}

function Parser.parse(command)
  if not command or command == "" then return nil end
  
  local parts = {}
  for word in command:gmatch("%S+") do
    table.insert(parts, word)
  end
  
  if #parts == 0 then return nil end
  
  local plugin = parts[1]:lower()
  local action = parts[2] and parts[2]:lower() or "help"
  local args = {}
  for i = 3, #parts do
    table.insert(args, parts[i])
  end
  
  -- special commands
  if plugin == "help" or plugin == "?" then
    return {plugin="system", action="help", args={}}
  elseif plugin == "quit" or plugin == "exit" then
    return {plugin="system", action="quit", args={}}
  elseif plugin == "calc" then
    -- calc takes full expression as args
    return {plugin="calc", action="eval", args={expr=table.concat(parts, " ", 2)}}
  end
  
  return {plugin=plugin, action=action, args=args}
end

return Parser
