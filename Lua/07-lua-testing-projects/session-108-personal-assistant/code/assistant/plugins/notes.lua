-- assistant/plugins/notes.lua — Notes plugin
local Notes = {}

function Notes.add(assistant, action, args)
  if action ~= "add" then return "Usage: note add <text>" end
  
  local text = table.concat(args, " ")
  table.insert(assistant.data.notes, {
    text = text,
    created = os.time(),
  })
  
  return "Note added: " .. text
end

function Notes.list(assistant, action, args)
  if #assistant.data.notes == 0 then
    return "No notes"
  end
  
  local lines = {"Notes (" .. #assistant.data.notes .. "):"}
  for i, note in ipairs(assistant.data.notes) do
    table.insert(lines, string.format("  %d. %s", i, note.text or note))
  end
  return table.concat(lines, "\n")
end

function Notes.search(assistant, action, args)
  local query = table.concat(args, " "):lower()
  local results = {}
  
  for i, note in ipairs(assistant.data.notes) do
    local text = (note.text or note):lower()
    if text:find(query, 1, true) then
      table.insert(results, note)
    end
  end
  
  if #results == 0 then return "No matches" end
  
  local lines = {"Search results:"}
  for i, note in ipairs(results) do
    table.insert(lines, string.format("  %d. %s", i, note.text or note))
  end
  return table.concat(lines, "\n")
end

function Notes.delete(assistant, action, args)
  local index = tonumber(args[1])
  if not index or not assistant.data.notes[index] then
    return "Invalid note number"
  end
  table.remove(assistant.data.notes, index)
  return "Note deleted"
end

return {name="note", commands=Notes}
