# پاسخ تمرین‌های جلسه ۳

## آسان

### ۱. اجرا
```bash
lua code/main.lua
```

### ۲. Syntax error
```lua
print("hello"  -- خطای syntax: ')' expected near <eof>
```

## متوسط

### ۳. فایل جدید
```lua
local x = 10
local y = 20
print(x + y)
print("hello" .. " world")
for i = 1, 5 do print(i) end
```

### ۴. Runtime error
```lua
print(undefined.x)  -- attempt to index a nil value
```

## سخت

### ۵. loadfile
```lua
local f, err = loadfile("code/main.lua")
if f then
  print("syntax OK")
  f()  -- حالا اجرا کن
else
  print("error:", err)
end
```

### ۶. چند خطای syntax
```lua
-- x =  -- missing value
-- print("unclosed  -- missing )
-- local = 5  -- reserved word
```
