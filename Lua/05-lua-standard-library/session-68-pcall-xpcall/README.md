# جلسه ۶۸ — `pcall` و `xpcall`

## اهداف یادگیری
- `pcall` برای error handling
- `xpcall` با error handler
- error propagation
- patterns برای safe execution

## پیش‌نیازها
- جلسه‌های ۱ تا ۶۷

## `pcall`

```lua
local ok, result = pcall(function()
  return riskyOperation()
end)
if ok then
  print("success:", result)
else
  print("error:", result)
end
```

## `xpcall`

```lua
local function errorHandler(err)
  print("error handler:", err)
  return err
end
local ok, result = xpcall(function()
  return riskyOperation()
end, errorHandler)
```

## تفاوت

- `pcall`: error را برمی‌گرداند
- `xpcall`: error handler می‌تواند error را transform کند

## کد این جلسه

`code/main.lua` error handling را نشان می‌دهد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
