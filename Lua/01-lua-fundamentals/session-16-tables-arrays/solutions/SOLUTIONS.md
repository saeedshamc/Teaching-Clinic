# پاسخ تمرین‌های جلسه ۱۶

## آسان

### ۱. Array
```lua
local t = {1, 2, 3, 4, 5}
print(#t)  -- 5
```

### ۲. insert/remove
```lua
local t = {1, 2, 3}
table.insert(t, 4)
table.insert(t, 1, 0)
table.remove(t)
table.remove(t, 1)
```

## متوسط

### ۳. ipairs
```lua
local arr = {"a", "b", "c"}
for i, v in ipairs(arr) do
  print(i, v)
end
```

### ۴. arr[0]
```lua
local arr = {10, 20, 30}
print(arr[0])  -- nil
```

## سخت

### ۵. Sparse array
```lua
local t = {1, nil, 3}
print(#t)  -- ممکن است 1 یا 3 باشد
```

### ۶. Array of tables
```lua
local users = {
  {name="a", age=1},
  {name="b", age=2},
}
for i, u in ipairs(users) do
  print(u.name, u.age)
end
```
