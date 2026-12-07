-- پروژهٔ جلسه ۱۰۲ — Complete Neovim Plugin Demo
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. script_dir .. "/?/init.lua;" .. package.path

_G.vim = dofile(script_dir .. "/vim_stub.lua")

local myplugin = require("myplugin")

myplugin.setup({
  statusline = {
    show_filetype = true,
    show_line = true,
    show_git = true,
    separator = " ❯ ",
  },
  commands = {
    Format = function() print("Formatting...") end,
    GitStatus = function() print("Git: main") end,
    ClearCache = function() print("Cache cleared") end,
  },
  keymaps = {
    ["<leader>ff"] = "Format",
    ["<leader>gs"] = "GitStatus",
  },
})

-- تست
vim.current.buffer = {name="main.lua", filetype="lua", line=10, col=5}
print("Statusline: " .. myplugin.statusline())

myplugin.execute("Format")
myplugin.execute("GitStatus")
myplugin.execute("ClearCache")

myplugin.on("BufWritePost", function(ev)
  print("Saved: " .. ev.buf.name)
end)
vim.trigger_autocmd("BufWritePost")

print("\nDONE")
