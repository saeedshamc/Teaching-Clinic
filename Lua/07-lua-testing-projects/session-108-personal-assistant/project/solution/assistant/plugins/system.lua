-- assistant/plugins/system.lua — System plugin
local System = {}

function System.help(assistant, action, args)
  return [[Available commands:
  note add <text>     - Add a note
  note list           - List all notes
  note search <query> - Search notes
  note delete <n>     - Delete note by number
  reminder add <text> - Add a reminder
  reminder list       - List pending reminders
  reminder done <n>   - Mark reminder as done
  reminder clear      - Clear completed
  calc <expr>         - Calculate expression
  system info         - System information
  help                - Show this help
  quit                - Exit assistant]]
end

function System.info(assistant, action, args)
  local info = {
    "System Information:",
    "  Lua version: " .. _VERSION,
    "  OS: " .. (package.config:sub(1,1) == "\\" and "Windows" or "Unix"),
    "  Time: " .. os.date("%Y-%m-%d %H:%M:%S"),
    "  Notes: " .. #assistant.data.notes,
    "  Reminders: " .. #assistant.data.reminders,
  }
  return table.concat(info, "\n")
end

function System.quit(assistant, action, args)
  return "Goodbye!"
end

return {name="system", commands=System}
