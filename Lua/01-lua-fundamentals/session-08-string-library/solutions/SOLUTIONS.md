# پاسخ تمرین‌های جلسه ۸

## آسان

### ۱. rep
```lua
print(string.rep("*", 10))  -- **********
```

### ۲. reverse
```lua
print(("hello"):reverse())  -- olleh
```

## متوسط

### ۳. format
```lua
print(string.format("%05.2f", 3.14159))  -- 03.14
```

### ۴. find
```lua
local s = "hello world"
print(s:find("o"))      -- 5 5
print(s:find("wor"))    -- 7 9
print(s:find("xyz"))    -- nil
```

## سخت

### ۵. gsub uppercase
```lua
local s = "hello world"
print(s:gsub("(%w+)", string.upper))  -- HELLO WORLD
```

### ۶. byte/char
```lua
local bytes = {}
for i = 1, #s do bytes[i] = s:byte(i) end
local rebuilt = string.char(table.unpack(bytes))
```
