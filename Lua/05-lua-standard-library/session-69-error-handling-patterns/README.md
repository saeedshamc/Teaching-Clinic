# جلسه ۶۹ — Error Handling Patterns

## اهداف یادگیری
- error objects با metatables
- custom error types
- error propagation patterns
- Result/Either pattern

## پیش‌نیازها
- جلسه‌های ۱ تا ۶۸

## Error Objects

```lua
local function makeError(msg, code)
  return setmetatable({message=msg, code=code}, {
    __tostring = function(self) return "Error["..self.code.."]: "..self.message end
  })
end
error(makeError("fail", 500))
```

## Result Pattern

```lua
local function try(fn, ...)
  local ok, result = pcall(fn, ...)
  if ok then return {ok=true, value=result}
  else return {ok=false, error=result} end
end
```

## کد این جلسه

`code/main.lua` error patterns را نشان می‌دهد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
