# جلسه ۶۵ — Bitwise Operators

## اهداف یادگیری
- `&`, `|`, `~`, `<<`, `>>` در Lua 5.3+
- bit manipulation
- flags و bit masks
- practical uses

## پیش‌نیازها
- جلسه‌های ۱ تا ۶۴

## عملگرها

```lua
local a, b = 5, 3
print(a & b)  -- AND: 1
print(a | b)  -- OR: 7
print(a ~ b)  -- XOR: 6
print(~a)     -- NOT: -6
print(a << 1) -- shift left: 10
print(a >> 1) -- shift right: 2
```

## کاربردها

- **Flags:** `READ=1, WRITE=2, EXEC=4` → `perm = READ | WRITE`
- **Bit masks:** `value & 0xFF` برای lower byte
- **Hash:** bit mixing

## کد این جلسه

`code/main.lua` bitwise operations را نشان می‌دهد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
