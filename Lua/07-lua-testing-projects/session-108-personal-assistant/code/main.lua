-- جلسه ۱۱۰ — Personal Assistant Demo
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. script_dir .. "/?/init.lua;" .. package.path

print("=== Personal Assistant Demo ===")
print("دستورات: note add ..., reminder add ..., calc ..., help, quit")
print("=" .. string.rep("-", 50))

local Assistant = require("assistant")

local assistant = Assistant.new({
  dataFile = "assistant_data.json",
})

-- دستورات نمونه
local commands = {
  "help",
  "note add Buy milk tomorrow",
  "note add Call John at 5pm",
  "note list",
  "reminder add Drink water in 30 minutes",
  "reminder list",
  "calc 2 + 3 * 4",
  "calc (10 + 5) * 2",
  "system info",
  "note search milk",
  "help",
}

for _, cmd in ipairs(commands) do
  print("\n> " .. cmd)
  local result = assistant:execute(cmd)
  if result then
    print(result)
  end
end

print("\n=== Final Data ===")
local data = assistant:getData()
print("Notes: " .. #data.notes)
print("Reminders: " .. #data.reminders)

print("\nSESSION110-OK")
