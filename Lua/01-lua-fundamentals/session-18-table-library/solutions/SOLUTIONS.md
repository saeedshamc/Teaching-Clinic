# پاسخ تمرین‌های جلسه ۱۸

## آسان

### ۱. insert/remove
```lua
local t = {1, 2, 3}
table.insert(t, 4)
table.insert(t, 1, 0)
table.remove(t)
table.remove(t, 1)
```

### ۲. concat
```lua
local t = {"a", "b", "c"}
print(table.concat(t, ", "))
```

## متوسط

### ۳. sort with comparator
```lua
local t = {5, 3, 8, 1}
table.sort(t, function(a, b) return a > b end)
```

### ۴. unpack
```lua
local t = {1, 2, 3}
print(table.unpack(t))
```

## سخت

### ۵. move
```lua
local src = {1, 2, 3, 4, 5}
local dst = {}
table.move(src, 1, 5, 1, dst)
```

### ۶. pack
```lua
local function f(...)
  local args = table.pack(...)
  print(args.n)
end
```
