-- جلسه ۹۶ — Task Manager CLI
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. package.path

local TaskManager = require("task_manager")

print("=== Task Manager CLI ===")

local tm = TaskManager.new("tasks.json")

-- شبیه‌سازی دستورات
local commands = {
  {"add", "Buy groceries", "high", "2024-02-01", {"shopping", "home"}},
  {"add", "Write report", "medium", "2024-01-20", {"work"}},
  {"add", "Call mom", "low", nil, {"personal"}},
  {"add", "Fix bug", "high", "2024-01-15", {"work", "urgent"}},
  {"list"},
  {"list", "--priority", "high"},
  {"list", "--tag", "work"},
  {"done", "1"},
  {"stats"},
}

for _, cmd in ipairs(commands) do
  print("\n> task " .. table.concat(cmd, " "))
  tm:execute(cmd)
end

print("\nSESSION96-OK")
