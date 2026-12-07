# جلسه ۶۳ — Pattern Matching در Lua

## اهداف یادگیری
- Lua patterns (شبیه regex ولی متفاوت)
- `string.match`, `string.gmatch`, `string.gsub`
- character classes و quantifiers
- captures و/frontiers

## پیش‌نیازها
- جلسه‌های ۱ تا ۶۲

## تفاوت با Regex

Lua patterns قدرت کمتری دارند ولی سریع‌تر و ساده‌تر:
- `%d` به‌جای `\d` (digit)
- `%a` letter, `%s` space, `%w` alphanumeric
- `+` یک یا چند، `*` صفر یا چند، `-` non-greedy، `?` optional
- `()` برای captures
- frontier pattern `%f[set]`

## مثال‌ها

```lua
("hello 123"):match("(%d+)")     -- "123"
("a,b,c"):gmatch("([^,]+)")      -- iterate a, b, c
("hello"):gsub("l", "L")          -- "heLLo"
```

## کد این جلسه

`code/main.lua` الگوهای مختلف را نشان می‌دهد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
