-- پروژهٔ جلسه ۱۱۰ — Complete Personal Assistant Demo
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. script_dir .. "/?/init.lua;" .. package.path

local Assistant = require("assistant")

print("=== Complete Personal Assistant ===")

local assistant = Assistant.new({dataFile="assistant_demo.json"})

-- interactive commands
local commands = {
  "note add Buy groceries",
  "note add Call mom",
  "note add Finish project",
  "note list",
  "note search groceries",
  "reminder add Take medicine",
  "reminder list",
  "calc 100 / 4 + 25",
  "calc 2 ^ 10",
  "system info",
  "note delete 2",
  "note list",
}

for _, cmd in ipairs(commands) do
  print("\n> " .. cmd)
  local result = assistant:execute(cmd)
  if result then print(result) end
end

print("\n=== Summary ===")
local data = assistant:getData()
print("Total notes: " .. #data.notes)
print("Total reminders: " .. #data.reminders)

print("\nDONE")
