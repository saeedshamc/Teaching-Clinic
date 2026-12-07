# پاسخ تمرین‌های جلسه ۶۷

## آسان
```lua
print(debug.traceback("msg"))
local info = debug.getinfo(func)
print(info.name, info.what)
```

### ۲. Getinfo
```lua
for i = 1, 10 do
  local info = debug.getinfo(i)
  if info then print(info.name, info.currentline) end
end
```

## متوسط
```lua
-- getlocal: iterate locals at level
debug.sethook(function(e,l) print(l) end, "l")
```

## سخت
```lua
-- profiling: count calls per function
-- upvalue: getupvalue(func, n), setupvalue(func, n, v)
```
