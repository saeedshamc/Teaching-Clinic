-- task_manager.lua — Task Manager
local TaskManager = {}
TaskManager.__index = TaskManager

local PRIORITIES = {low=1, medium=2, high=3}

function TaskManager.new(storagePath)
  return setmetatable({
    tasks = {},
    nextId = 1,
    storagePath = storagePath,
  }, TaskManager)
end

function TaskManager:add(title, priority, dueDate, tags)
  priority = priority or "medium"
  if not PRIORITIES[priority] then priority = "medium" end
  
  local task = {
    id = self.nextId,
    title = title,
    priority = priority,
    dueDate = dueDate,
    tags = tags or {},
    done = false,
    created = os.time(),
    completed = nil,
  }
  self.nextId = self.nextId + 1
  table.insert(self.tasks, task)
  self:save()
  return task
end

function TaskManager:list(filter)
  filter = filter or {}
  local result = {}
  
  for _, task in ipairs(self.tasks) do
    local match = true
    
    if filter.priority and task.priority ~= filter.priority then match = false end
    if filter.tag then
      local hasTag = false
      for _, t in ipairs(task.tags) do
        if t == filter.tag then hasTag = true break end
      end
      if not hasTag then match = false end
    end
    if filter.done ~= nil and task.done ~= filter.done then match = false end
    
    if match then table.insert(result, task) end
  end
  
  -- sort by priority then due date
  table.sort(result, function(a, b)
    if PRIORITIES[a.priority] ~= PRIORITIES[b.priority] then
      return PRIORITIES[a.priority] > PRIORITIES[b.priority]
    end
    if a.dueDate and b.dueDate then return a.dueDate < b.dueDate end
    return a.id < b.id
  end)
  
  return result
end

function TaskManager:done(id)
  for _, task in ipairs(self.tasks) do
    if task.id == id then
      task.done = true
      task.completed = os.time()
      self:save()
      return true
    end
  end
  return false
end

function TaskManager:remove(id)
  for i, task in ipairs(self.tasks) do
    if task.id == id then
      table.remove(self.tasks, i)
      self:save()
      return true
    end
  end
  return false
end

function TaskManager:stats()
  local total = #self.tasks
  local done = 0
  local byPriority = {low=0, medium=0, high=0}
  local byTag = {}
  
  for _, task in ipairs(self.tasks) do
    if task.done then done = done + 1 end
    byPriority[task.priority] = (byPriority[task.priority] or 0) + 1
    for _, tag in ipairs(task.tags) do
      byTag[tag] = (byTag[tag] or 0) + 1
    end
  end
  
  return {
    total = total,
    done = done,
    pending = total - done,
    completionRate = total > 0 and (done/total*100) or 0,
    byPriority = byPriority,
    byTag = byTag,
  }
end

-- === Persistence ===
function TaskManager:save()
  -- simple JSON-like serialization
  local parts = {"{\"tasks\":["}
  for i, task in ipairs(self.tasks) do
    local tags = "{" .. table.concat(
      (function()
        local t = {}
        for _, tag in ipairs(task.tags) do t[#t+1] = '"' .. tag .. '"' end
        return t
      end)(), ",") .. "}"
    table.insert(parts, string.format(
      '{"id":%d,"title":"%s","priority":"%s","dueDate":%s,"tags":%s,"done":%s,"created":%d}',
      task.id, task.title:gsub('"', '\\"'), task.priority,
      task.dueDate and '"' .. task.dueDate .. '"' or "null",
      tags, tostring(task.done), task.created))
    if i < #self.tasks then table.insert(parts, ",") end
  end
  table.insert(parts, "],\"nextId\":" .. self.nextId .. "}")
  
  local f = io.open(self.storagePath, "w")
  if f then f:write(table.concat(parts)); f:close() end
end

function TaskManager:load()
  local f = io.open(self.storagePath, "r")
  if not f then return end
  local content = f:read("*a")
  f:close()
  
  -- simple parser — در real از json_parser استفاده کنید
  -- اینجا فقط ساختار را می‌سازیم
  self.tasks = {}
  self.nextId = 1
end

-- === CLI ===
function TaskManager:execute(args)
  -- flatten nested tables (tags)
  local flat = {}
  for _, a in ipairs(args) do
    if type(a) == "table" then
      for _, v in ipairs(a) do table.insert(flat, v) end
    else
      table.insert(flat, a)
    end
  end
  args = flat
  local cmd = args[1]
  
  if cmd == "add" then
    local title = args[2]
    local priority = args[3]
    local dueDate = args[4]
    local tags = {}
    for i = 5, #args do table.insert(tags, args[i]) end
    local task = self:add(title, priority, dueDate, tags)
    print("Added task #" .. task.id .. ": " .. task.title)
    
  elseif cmd == "list" then
    local filter = {}
    local i = 2
    while i <= #args do
      if args[i] == "--priority" then filter.priority = args[i+1]; i = i + 2
      elseif args[i] == "--tag" then filter.tag = args[i+1]; i = i + 2
      elseif args[i] == "--done" then filter.done = true; i = i + 1
      else i = i + 1 end
    end
    
    local tasks = self:list(filter)
    if #tasks == 0 then
      print("No tasks found.")
    else
      print(string.format("%-4s %-8s %-15s %-12s %s", "ID", "PRIORITY", "DUE", "TAGS", "TITLE"))
      print(string.rep("-", 60))
      for _, t in ipairs(tasks) do
        local status = t.done and "[x]" or "[ ]"
        print(string.format("%-4d %-8s %-15s %-12s %s %s",
          t.id, t.priority, t.dueDate or "-",
          table.concat(t.tags, ","), status, t.title))
      end
    end
    
  elseif cmd == "done" then
    local id = tonumber(args[2])
    if id and self:done(id) then
      print("Task #" .. id .. " marked as done.")
    else
      print("Task not found.")
    end
    
  elseif cmd == "remove" then
    local id = tonumber(args[2])
    if id and self:remove(id) then
      print("Task #" .. id .. " removed.")
    else
      print("Task not found.")
    end
    
  elseif cmd == "stats" then
    local s = self:stats()
    print("=== Statistics ===")
    print("Total:", s.total)
    print("Done:", s.done)
    print("Pending:", s.pending)
    print(string.format("Completion: %.1f%%", s.completionRate))
    print("\nBy priority:")
    for p, c in pairs(s.byPriority) do print("  " .. p .. ": " .. c) end
    print("\nBy tag:")
    for tag, c in pairs(s.byTag) do print("  " .. tag .. ": " .. c) end
    
  else
    print("Commands: add, list, done, remove, stats")
    print("Usage: task <command> [args]")
  end
end

return TaskManager
