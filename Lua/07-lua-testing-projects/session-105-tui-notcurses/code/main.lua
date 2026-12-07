-- جلسه ۱۰۷ — TUI Demo
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. script_dir .. "/?/init.lua;" .. package.path

print("=== TUI Demo ===")
print("(در ترمینال واقعی اجرا کنید — اینجا simulated output)")

local TUI = require("tui")

-- ساخت app
local app = TUI.new({
  title = "My App",
  width = 40,
  height = 15,
})

-- ساخت widgets
local title = TUI.Label.new({text="Welcome to TUI!", style="bold"})
local input = TUI.Input.new({placeholder="Enter your name...", width=30})
local button = TUI.Button.new({text="Submit", onClick=function()
  print("Submitted: " .. input:getValue())
end})
local list = TUI.List.new({
  items = {"Item 1", "Item 2", "Item 3", "Item 4"},
  height = 5,
})
local progress = TUI.Progress.new({value=50, width=30})

-- layout
app:addWidget(title, {row=1, col=1})
app:addWidget(input, {row=3, col=1})
app:addWidget(button, {row=4, col=1})
app:addWidget(list, {row=6, col=1})
app:addWidget(progress, {row=12, col=1})

-- simulated render
print("\n--- Rendered Output ---")
local output = app:render()
print(output)

print("\n--- Widget States ---")
print("Input value: " .. input:getValue())
print("List selected: " .. list:getSelected())
print("Progress: " .. progress:getValue() .. "%")

print("\nSESSION107-OK")
