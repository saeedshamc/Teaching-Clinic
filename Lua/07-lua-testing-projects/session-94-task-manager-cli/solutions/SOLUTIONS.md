# پاسخ تمرین‌های جلسه ۹۶

## آسان
```lua
tm:add("Task", "high", "2024-01-01", {"tag"})
tm:list({priority="high"})
```

### ۲. Due date sort
```lua
table.sort(tasks, function(a,b)
  if a.dueDate and b.dueDate then return a.dueDate < b.dueDate end
  return false
end)
```

## سخت
```lua
-- dependencies: task.dependsOn = {id1, id2}
-- check before marking done
```
