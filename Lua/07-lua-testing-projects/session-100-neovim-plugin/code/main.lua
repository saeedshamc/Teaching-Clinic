-- جلسه ۱۰۲ — Neovim Plugin Demo
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. script_dir .. "/?/init.lua;" .. package.path

-- vim stub برای اجرای standalone
_G.vim = dofile(script_dir .. "/vim_stub.lua")

print("=== Neovim Plugin Demo ===")

local myplugin = require("myplugin")

-- راه‌اندازی plugin
myplugin.setup({
  statusline = {
    show_filetype = true,
    show_line = true,
    separator = " | ",
  },
  commands = {
    HelloWorld = function()
      print("Hello from MyPlugin!")
    end,
  },
})

-- تست statusline
print("\n--- Statusline ---")
vim.current.buffer = {name="test.lua", filetype="lua", line=42, col=10}
print("Statusline: " .. myplugin.statusline())

-- تست دستورات
print("\n--- Commands ---")
myplugin.execute("HelloWorld")

-- تست autocmd
print("\n--- Autocmd ---")
myplugin.on("BufWritePost", function()
  print("[autocmd] File saved!")
end)
vim.current.buffer.name = "main.lua"
vim.trigger_autocmd("BufWritePost")

print("\nSESSION102-OK")
