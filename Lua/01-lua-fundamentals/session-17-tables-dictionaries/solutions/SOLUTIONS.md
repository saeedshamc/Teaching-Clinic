# پاسخ تمرین‌های جلسه ۱۷

## آسان

### ۱. Dictionary
```lua
local dict = {name = "Saeed", age = 25, city = "Tehran"}
```

### ۲. Access
```lua
print(dict.name)      -- Saeed
print(dict["name"])   -- Saeed
```

## متوسط

### ۳. pairs
```lua
for k, v in pairs(dict) do
  print(k, v)
end
```

### ۴. Nested
```lua
local user = {address = {city = "Tehran"}}
print(user.address.city)
```

## سخت

### ۵. Sorted iteration
```lua
local keys = {}
for k in pairs(dict) do table.insert(keys, k) end
table.sort(keys)
for _, k in ipairs(keys) do
  print(k, dict[k])
end
```

### ۶. nil vs false vs missing
```lua
local t = {a = 1, b = false}
print(t.a)  -- 1
print(t.b)  -- false
print(t.c)  -- nil (missing)
t.e = nil   -- removes key
```
