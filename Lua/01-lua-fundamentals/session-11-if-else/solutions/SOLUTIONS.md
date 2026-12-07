# پاسخ تمرین‌های جلسه ۱۱

## آسان

### ۱. Basic if
```lua
if x > 0 then
  print("positive")
end
```

### ۲. if/elseif/else
```lua
if score >= 90 then
  print("A")
elseif score >= 80 then
  print("B")
else
  print("F")
end
```

## متوسط

### ۳. Ternary-like
```lua
local status = age >= 18 and "adult" or "minor"
```

### ۴. Early return
```lua
local function check(x)
  if x == nil then return "nil" end
  if x < 0 then return "negative" end
  if x == 0 then return "zero" end
  return "positive"
end
```

## سخت

### ۵. Grade calculator
```lua
local function grade(score)
  if score >= 90 then return "A"
  elseif score >= 80 then return "B"
  elseif score >= 70 then return "C"
  elseif score >= 60 then return "D"
  else return "F" end
end
```

### ۶. Complex conditions
```lua
if a > 0 and b > 0 then
  print("both positive")
elseif a > 0 or b > 0 then
  print("one positive")
else
  print("both negative")
end
```
