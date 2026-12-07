# پاسخ تمرین‌های جلسه ۷

## آسان

### ۱. Multiline
```lua
local s = [[
line 1
line 2
]]
```

### ۲. Length
```lua
local s = "hello"
print(#s)  -- 5
```

## متوسط

### ۳. Conversion
```lua
print(tostring(42))      -- "42"
print(tonumber("42"))    -- 42
print(tonumber("abc"))   -- nil
```

### ۴. Methods
```lua
local s = "Hello World"
print(s:upper())   -- HELLO WORLD
print(s:lower())   -- hello world
```

## سخت

### ۵. find
```lua
local s = "hello world"
print(s:find("world"))     -- 7 9
print(s:find("o"))         -- 5 5 (first match)
print(s:find("xyz"))       -- nil
```

### ۶. format
```lua
print(string.format("%d", 42))
print(string.format("%.2f", 3.14159))
print(string.format("%x", 255))  -- ff
```
