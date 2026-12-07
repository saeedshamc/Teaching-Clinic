-- پروژهٔ جلسه ۹۶ — Full Task Manager
local TaskManager = require("task_manager")

local tm = TaskManager.new("tasks.json")

-- demo full workflow
print("=== Full Task Manager Demo ===")

-- add tasks with all features
tm:add("Project Alpha", "high", "2024-02-01", {"work", "urgent"})
tm:add("Buy milk", "low", "2024-01-15", {"personal", "shopping"})
tm:add("Weekly report", "medium", "2024-01-20", {"work", "recurring"})
tm:add("Fix login bug", "high", "2024-01-10", {"work", "bug"})

-- list all
print("\nAll tasks:")
tm:execute({"list"})

-- filter by tag
print("\nWork tasks:")
tm:execute({"list", "--tag", "work"})

-- mark done
tm:execute({"done", "4"})

-- stats
print("\nFinal stats:")
tm:execute({"stats"})

print("\nDONE")
