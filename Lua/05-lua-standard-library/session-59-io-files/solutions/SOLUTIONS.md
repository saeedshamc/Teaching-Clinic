# پاسخ تمرین‌های جلسه ۵۹

## آسان
```lua
local f = io.open("test.txt", "w")
f:write("hello\n")
f:close()
local f2 = io.open("test.txt", "r")
print(f2:read("*a"))
```

### ۲. Modes
```lua
io.open("f", "r")  -- read
io.open("f", "w")  -- write
io.open("f", "a")  -- append
io.open("f", "r+") -- read+write
```

## متوسط
```lua
for line in f:lines() do print(line) end
-- append: io.open("f", "a")
```

## سخت
```lua
-- binary: io.open("f", "wb"/"rb")
-- check: local f = io.open("f", "r"); if f then ... end
```
