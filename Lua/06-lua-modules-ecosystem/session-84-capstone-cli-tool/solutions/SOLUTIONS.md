# پاسخ تمرین‌های جلسه ۸۶

## آسان
```lua
cli:command("newcmd", "Description", function(args, opts)
  print("ran newcmd")
end)
```

### ۲. Subcommand
```lua
cli:command("user", "User mgmt", function(args, opts)
  local sub = args[1]
  if sub == "add" then ... end
end)
```

## متوسط
```lua
-- config file
local function loadConfig(path)
  for line in io.lines(path) do
    local k, v = line:match("^(%w+)=(.+)$")
    if k then config[k] = v end
  end
end
```

## سخت
```lua
-- plugin: dynamically load commands from directory
```
