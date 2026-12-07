# پاسخ تمرین‌های جلسه ۱۱۰

## آسان
```lua
-- assistant/plugins/weather.lua
local Weather = {}
function Weather.current(assistant, action, args)
  return "Weather: Sunny, 25°C"
end
return Weather
```

### ۲. Parser بهتر
```lua
function Parser.parse(command)
  -- پشتیبانی از alias ها
  local aliases = {n="note", r="reminder", c="calc"}
  -- ...
end
```

## سخت
```lua
-- scheduling با coroutine
function Assistant:scheduleReminder(text, delay)
  coroutine.wrap(function()
    socket.sleep(delay)
    print("Reminder: " .. text)
  end)()
end
```
