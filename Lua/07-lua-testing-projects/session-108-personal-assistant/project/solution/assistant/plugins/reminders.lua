-- assistant/plugins/reminders.lua — Reminders plugin
local Reminders = {}

function Reminders.add(assistant, action, args)
  if action ~= "add" then return "Usage: reminder add <text> in <time>" end
  
  local text = table.concat(args, " ")
  table.insert(assistant.data.reminders, {
    text = text,
    created = os.time(),
    done = false,
  })
  
  return "Reminder added: " .. text
end

function Reminders.list(assistant, action, args)
  local pending = {}
  for _, r in ipairs(assistant.data.reminders) do
    if not r.done then table.insert(pending, r) end
  end
  
  if #pending == 0 then return "No pending reminders" end
  
  local lines = {"Pending reminders:"}
  for i, r in ipairs(pending) do
    table.insert(lines, string.format("  %d. %s", i, r.text or r))
  end
  return table.concat(lines, "\n")
end

function Reminders.done(assistant, action, args)
  local index = tonumber(args[1])
  local count = 0
  for _, r in ipairs(assistant.data.reminders) do
    if not r.done then
      count = count + 1
      if count == index then
        r.done = true
        return "Reminder marked as done"
      end
    end
  end
  return "Invalid reminder number"
end

function Reminders.clear(assistant, action, args)
  local kept = {}
  for _, r in ipairs(assistant.data.reminders) do
    if not r.done then table.insert(kept, r) end
  end
  assistant.data.reminders = kept
  return "Completed reminders cleared"
end

return {name="reminder", commands=Reminders}
