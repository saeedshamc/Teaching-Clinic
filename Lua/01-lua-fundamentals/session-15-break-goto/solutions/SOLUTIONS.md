# پاسخ تمرین‌های جلسه ۱۵

## آسان

### ۱. break
```lua
for i = 1, 10 do
  if i == 5 then break end
  print(i)
end
```

### ۲. goto skip
```lua
for i = 1, 10 do
  if i % 2 == 0 then goto continue end
  print(i)
  ::continue::
end
```

## متوسط

### ۳. break nested
```lua
for i = 1, 3 do
  for j = 1, 3 do
    if j == 2 then break end
    print(i, j)
  end
end
```

### ۴. goto cleanup
```lua
local function process(data)
  if not data then goto cleanup end
  -- process...
  ::cleanup::
  print("done")
end
```

## سخت

### ۵. State machine
```lua
local state = "start"
::start::
print("start")
state = "middle"
goto middle
::middle::
print("middle")
state = "end"
goto finish
::finish::
print("finish")
```

### ۶. break vs goto
```lua
-- break: فقط loop را می‌شکند
-- goto: به هر label می‌رود (riskier)
```
