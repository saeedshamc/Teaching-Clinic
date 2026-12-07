-- myplugin/commands.lua — Plugin commands
local M = {}

local config

function M.setup(cfg)
  config = cfg
  
  -- register commands
  for name, fn in pairs(config.commands) do
    vim.api.nvim_create_user_command(name, function(opts)
      fn(opts.args)
    end, {nargs="*"})
  end
end

function M.execute(cmd)
  local parts = {}
  for word in cmd:gmatch("%S+") do
    table.insert(parts, word)
  end
  
  local name = parts[1]
  local handler = vim._commands[name]
  
  if handler then
    local args = table.concat({table.unpack(parts, 2)}, " ")
    handler.callback({args=args})
  else
    print("Unknown command: " .. name)
  end
end

return M
