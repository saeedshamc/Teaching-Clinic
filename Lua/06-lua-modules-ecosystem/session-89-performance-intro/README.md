# جلسه ۹۱ — Performance: Benchmark و Hotspot

## اهداف یادگیری
- benchmark با os.clock
- hotspot detection
- micro vs macro benchmarks
- interpreter overhead

## پیش‌نیازها
- جلسه‌های ۱ تا ۹۰

## Benchmark

```lua
local function benchmark(fn, iterations)
  collectgarbage("collect")
  local start = os.clock()
  for i = 1, iterations do fn() end
  local elapsed = os.clock() - start
  return elapsed, iterations / elapsed  -- seconds, ops/sec
end
```

## چه چیزی benchmark کنیم؟

| عملیات | نکته |
|---|---|
| table.concat vs .. | concat سریع‌تر برای رشته‌های زیاد |
| pairs vs ipairs | ipairs برای array سریع‌تر |
| local vs global | local همیشه سریع‌تر |
| string.format vs .. | concat ساده‌تر گاهی سریع‌تر |
| table.insert vs t[#t+1] | insert برای readability |

## کد این جلسه

`code/benchmark.lua` — benchmark framework.
`code/main.lua` — نمونه benchmarkها.
`project/solution/` — نسخهٔ کامل.
