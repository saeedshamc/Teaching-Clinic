# پاسخ تمرین‌های جلسه ۱۰۵

## آسان
```lua
client:set("key", "value")
local val = client:get("key")
```

### ۲. دستور جدید
```lua
function Redis:append(key, value)
  return self:command("APPEND", key, value)
end
```

## سخت
```lua
function Redis:pipeline()
  local cmds = {}
  return {
    set = function(k,v) table.insert(cmds, {"SET",k,v}) end,
    get = function(k) table.insert(cmds, {"GET",k}) end,
    exec = function()
      local results = {}
      for _, cmd in ipairs(cmds) do
        table.insert(results, self:command(unpack(cmd)))
      end
      return results
    end
  }
end
```
