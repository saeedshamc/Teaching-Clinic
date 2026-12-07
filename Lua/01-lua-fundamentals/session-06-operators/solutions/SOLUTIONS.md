# پاسخ تمرین‌های جلسه ۶

## آسان

### ۱. / vs //
```lua
print(10 / 3)   -- 3.333...
print(10 // 3)  -- 3
```

### ۲. Concat
```lua
print("Hello" .. " " .. "World")  -- Hello World
```

## متوسط

### ۳. Bitwise
```lua
print(5 & 3)  -- 1 (0101 & 0011 = 0001)
print(5 | 3)  -- 7 (0101 | 0011 = 0111)
print(5 ~ 3)  -- 6 (0101 ~ 0011 = 0110)
```

### ۴. Logical
```lua
print(1 and 2 or 3)  -- 2 (1 and 2 = 2, 2 or 3 = 2)
```

## سخت

### ۵. Power precedence
```lua
print(2 ^ 3 ^ 2)  -- 512 (right assoc: 2^(3^2) = 2^9 = 512)
```

### ۶. Unary vs power
```lua
print(-2 ^ 2)  -- -4 (unary binds tighter: (-2)^2 = 4, but actually -(2^2) = -4)
```
