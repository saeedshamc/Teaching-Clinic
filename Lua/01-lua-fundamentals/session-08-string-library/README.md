# جلسه ۸ — String Library

## اهداف یادگیری
- توابع string library
- `string.byte` و `string.char`
- `string.rep` و `string.reverse`
- `string.format` پیشرفته
- `string.find` و `string.match`

## پیش‌نیازها
- جلسه‌های ۱–۷

## string.byte و string.char

```lua
print(string.byte("A"))       -- 65
print(string.byte("ABC", 1, 3)) -- 65 66 67 (چند byte)
print(string.char(65, 66, 67))  -- "ABC"
print(string.char(104, 105))   -- "hi"
```

## string.rep و reverse

```lua
print(string.rep("ab", 3))    -- "ababab"
print(string.rep("=", 20))    -- "===================="
print(("hello"):reverse())    -- "olleh"
```

## string.sub

```lua
local s = "hello world"
print(s:sub(1, 5))    -- "hello"
print(s:sub(7))      -- "world"
print(s:sub(-5))     -- "world" (از آخر)
print(s:sub(1, -7))  -- "hello "
```

## string.find و string.match

```lua
local s = "hello world"
print(s:find("world"))     -- 7 11 (start, end)
print(s:find("o"))         -- 5 5
print(s:find("xyz"))       -- nil

-- captures
print(s:match("(%w+) (%w+)"))  -- "hello" "world"
print(s:match("h(%w+)"))       -- "ello"
```

## string.format

```lua
print(string.format("%d", 42))           -- 42
print(string.format("%5d", 42))          -- "   42"
print(string.format("%-5d|", 42))        -- "42   |"
print(string.format("%05d", 42))         -- "00042"
print(string.format("%x", 255))          -- ff
print(string.format("%X", 255))          -- FF
print(string.format("%o", 8))            -- 10
print(string.format("%e", 1234.5))       -- 1.234500e+03
print(string.format("%g", 1234.5))       -- 1234.5
print(string.format("%s", "hello"))      -- hello
print(string.format("%q", 'say "hi"'))   -- "say \"hi\""
print(string.format("%.2f", 3.14159))    -- 3.14
print(string.format("%10.3f", 3.14159))  -- "     3.142"
```

## کد این جلسه

`code/main.lua` همهٔ string library را نشان می‌دهد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
