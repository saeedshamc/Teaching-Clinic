# پاسخ تمرین‌های جلسه ۶۰

## آسان
```lua
local count = 0
for _ in io.lines("file.txt") do count = count + 1 end
```

### ۲. Find lines
```lua
local i = 0
for line in io.lines("file.txt") do
  i = i + 1
  if line:match("ERROR") then print(i, line) end
end
```

## متوسط
```lua
-- accumulator: total = total + value
-- early break: if condition then break end
```

## سخت
```lua
-- CSV: split by comma
-- coroutine: yield lines for parallel processing
```
