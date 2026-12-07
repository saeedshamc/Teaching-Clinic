# پاسخ تمرین‌های جلسه ۹

## آسان

### ۱. floor/ceil
```lua
print(math.floor(3.7))   -- 3
print(math.floor(-3.7))  -- -4
print(math.ceil(3.2))    -- 4
print(math.ceil(-3.2))   -- -3
```

### ۲. sqrt
```lua
print(math.sqrt(2))  -- 1.4142135623730951
```

## متوسط

### ۳. Dice
```lua
for i = 1, 10 do
  print(math.random(1, 6))
end
```

### ۴. Trig
```lua
print(math.sin(math.pi/2))  -- 1.0
print(math.cos(math.pi))    -- -1.0
```

## سخت

### ۵. randomseed
```lua
math.randomseed(os.time())
print(math.random(1, 100))
```

### ۶. modf
```lua
local int, frac = math.modf(3.14)
print(int, frac)  -- 3, 0.14
```
