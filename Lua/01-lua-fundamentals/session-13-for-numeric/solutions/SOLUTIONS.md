# پاسخ تمرین‌های جلسه ۱۳

## آسان

### ۱. Basic for
```lua
for i = 1, 10 do
  print(i)
end
```

### ۲. Countdown
```lua
for i = 10, 1, -1 do
  print(i)
end
```

## متوسط

### ۳. Float step
```lua
for i = 0, 1, 0.1 do
  io.write(string.format("%.1f ", i))
end
```

### ۴. Multiplication table
```lua
for i = 1, 10 do
  for j = 1, 10 do
    io.write(string.format("%4d", i*j))
  end
  print()
end
```

## سخت

### ۵. Sum n
```lua
local n = 100
local sum = 0
for i = 1, n do sum = sum + i end
print(sum)  -- n*(n+1)/2
```

### ۶. Float error
```lua
local total = 0
for i = 1, 10 do
  total = total + 0.1
end
print(string.format("%.1f", total))  -- 1.0
```
