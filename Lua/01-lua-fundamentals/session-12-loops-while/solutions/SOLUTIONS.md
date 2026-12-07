# پاسخ تمرین‌های جلسه ۱۲

## آسان

### ۱. while
```lua
local i = 1
while i <= 10 do
  print(i)
  i = i + 1
end
```

### ۲. repeat/until
```lua
local i = 0
repeat
  i = i + 1
  print(i)
until i >= 5
```

## متوسط

### ۳. break in nested
```lua
for i = 1, 5 do
  for j = 1, 5 do
    if j == 3 then break end
    print(i, j)
  end
end
```

### ۴. Flag pattern
```lua
local found = false
local i = 1
while not found and i <= 100 do
  if i % 7 == 0 then
    found = true
    print("found:", i)
  end
  i = i + 1
end
```

## سخت

### ۵. Collatz
```lua
local n = 27
local steps = 0
while n ~= 1 do
  if n % 2 == 0 then n = n / 2
  else n = 3*n + 1 end
  steps = steps + 1
end
print("steps:", steps)
```

### ۶. goto simulation
```lua
local i = 1
::top::
print(i)
i = i + 1
if i <= 5 then goto top end
```
