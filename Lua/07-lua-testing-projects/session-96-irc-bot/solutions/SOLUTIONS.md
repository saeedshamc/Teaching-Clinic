# پاسخ تمرین‌های جلسه ۹۸

## آسان
```lua
bot:registerCommand("mycmd", function(bot, sender, channel, args)
  return "response"
end)
```

### ۲. Op detection
```lua
-- parse MODE messages
if line:match("MODE #channel ") then ... end
```

## سخت
```lua
-- logging: io.open("log.txt", "a")
-- multi-channel: different command sets per channel
```
