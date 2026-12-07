# پاسخ تمرین‌های جلسه ۱

## آسان

### ۱. سه print
```lua
print("پیام اول")
print("پیام دوم")
print("پیام سوم")
```

### ۲. _VERSION
```lua
print(_VERSION)  -- Lua 5.4
```

## متوسط

### ۳. Table با ۵ عدد
```lua
local t = {10, 20, 30, 40, 50}
print(#t)  -- 5
```

### ۴. سه محاسبه
```lua
print(10 + 5, 10 - 5, 10 * 5)
```

## سخت

### ۵. Survey
```lua
print("نام شما؟")
local name = io.read()
print("سن شما؟")
local age = tonumber(io.read())
print("شهر؟")
local city = io.read()
print("خلاصه:", name, age, city)
```
