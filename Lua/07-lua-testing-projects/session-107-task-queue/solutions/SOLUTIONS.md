# پاسخ تمرین‌های جلسه ۱۰۹

## آسان
```lua
local w = Worker.new({id="worker-4", queue=queue})
w.onTask = function(task) return task:execute() end
w:start()
```

### ۲. Priority
```lua
queue:push(Task.new({priority=10, name="urgent"}))
queue:push(Task.new({priority=1, name="normal"}))
-- urgent first
```

## سخت
```lua
-- persistence با serialization
function Queue:save(filename)
  local data = {pending=self.pending, completed=self.completed}
  local f = io.open(filename, "w")
  f:write(serialize(data))
  f:close()
end
```
