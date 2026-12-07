-- myplugin/init.lua — Plugin entry point
local M = {}

local config = require("myplugin.config")
local commands = require("myplugin.commands")

function M.setup(opts)
  config.setup(opts or {})
  commands.setup(config)
end

function M.statusline()
  local parts = {}
  local cfg = config.statusline
  
  if cfg.show_filetype then
    table.insert(parts, vim.current.buffer.filetype or "text")
  end
  
  if cfg.show_line then
    table.insert(parts, string.format("%d:%d", 
      vim.current.buffer.line, vim.current.buffer.col))
  end
  
  table.insert(parts, vim.fn.fnamemodify(vim.current.buffer.name, ":t"))
  
  return table.concat(parts, cfg.separator or " | ")
end

function M.execute(cmd)
  return commands.execute(cmd)
end

function M.on(event, callback)
  vim.api.nvim_create_autocmd(event, {
    callback = function(ev)
      callback(ev)
    end,
  })
end

return M
