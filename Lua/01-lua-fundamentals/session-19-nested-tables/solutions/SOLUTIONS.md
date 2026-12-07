# پاسخ تمرین‌های جلسه ۱۹

## آسان

### ۱. Array of tables
```lua
local users = {
  {name="a", age=1},
  {name="b", age=2},
}
```

### ۲. Matrix
```lua
local m = {{1,2,3},{4,5,6},{7,8,9}}
for i=1,3 do for j=1,3 do print(m[i][j]) end end
```

## متوسط

### ۳. Nested dict
```lua
local config = {server = {host="x", port=80}}
```

### ۴. Traverse
```lua
local function traverse(t, indent)
  indent = indent or 0
  for k, v in pairs(t) do
    if type(v) == "table" then
      print(string.rep("  ", indent) .. k .. ":")
      traverse(v, indent + 1)
    else
      print(string.rep("  ", indent) .. k .. ": " .. tostring(v))
    end
  end
end
```

## سخت

### ۵. JSON-like
```lua
local data = {user = {name="x", address = {city="y"}}}
```

### ۶. Deep access
```lua
print(data.user.address.city)
```
