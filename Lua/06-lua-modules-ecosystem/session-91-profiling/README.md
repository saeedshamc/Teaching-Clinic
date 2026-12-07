# جلسه ۹۳ — Profiling با debug.sethook

## اهداف یادگیری
- debug.sethook برای counting hooks
- call/return counting
- execution time per function
- line-level profiling

## پیش‌نیازها
- جلسه‌های ۱ تا ۹۲

## debug.sethook

```lua
-- count calls
local counts = {}
debug.sethook(function(event)
  if event == "call" then
    local info = debug.getinfo(2)
    counts[info.name or "?"] = (counts[info.name or "?"] or 0) + 1
  end
end, "c")  -- "c" = call events

-- اجرا
myFunction()

debug.sethook()  -- خاموش کردن
```

## hook types

| mask | events |
|---|---|
| `"c"` | call, return, tail call |
| `"l"` | line execution |
| `"r"` | return |
| count | after N instructions |

## کد این جلسه

`code/profiler.lua` — counting profiler.
`code/main.lua` — دمو.
`project/solution/` — نسخهٔ کامل با line profiling.
