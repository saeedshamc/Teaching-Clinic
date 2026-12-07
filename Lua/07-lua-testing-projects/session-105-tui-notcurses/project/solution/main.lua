-- پروژهٔ جلسه ۱۰۷ — Complete TUI App Demo
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. script_dir .. "/?/init.lua;" .. package.path

local TUI = require("tui")

print("=== Complete TUI App ===")

local app = TUI.new({title="Task Manager", width=50, height=20})

-- widgets
local title = TUI.Label.new({text="Task Manager", style="bold", width=50})
local nameInput = TUI.Input.new({placeholder="Task name...", width=30})
local priorityList = TUI.List.new({
  items={"Low", "Medium", "High"},
  height=3, width=15,
})
local addBtn = TUI.Button.new({
  text="Add Task",
  onClick=function()
    print("Added: " .. nameInput:getValue() .. " (" .. priorityList:getSelected() .. ")")
  end,
})
local tasks = TUI.List.new({
  items={"Task 1", "Task 2", "Task 3"},
  height=8, width=40,
})
local progress = TUI.Progress.new({value=33, width=40})

app:addWidget(title, {row=1, col=1})
app:addWidget(nameInput, {row=3, col=1})
app:addWidget(priorityList, {row=3, col=35})
app:addWidget(addBtn, {row=4, col=1})
app:addWidget(tasks, {row=6, col=1})
app:addWidget(progress, {row=15, col=1})

-- simulated interactions
print("\n--- Before interaction ---")
print(app:render())

nameInput:setValue("Buy groceries")
priorityList.selected = 3

print("\n--- After interaction ---")
print("Input: " .. nameInput:getValue())
print("Priority: " .. priorityList:getSelected())

print("\nDONE")
