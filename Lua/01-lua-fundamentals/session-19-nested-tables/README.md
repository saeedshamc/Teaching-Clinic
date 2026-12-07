# جلسه ۱۹ — Nested Tables و ساختارهای پیچیده

## اهداف یادگیری
- table داخل table
- array of tables
- table of tables (matrix)
- mixed structures
- traverse و print nested

## پیش‌نیازها
- جلسه‌های ۱–۱۸

## Array of Tables

```lua
local users = {
  {name = "Saeed", age = 25},
  {name = "Ali", age = 30},
  {name = "Reza", age = 35},
}

for i, u in ipairs(users) do
  print(i, u.name, u.age)
end
```

## Table of Tables (Matrix)

```lua
local matrix = {
  {1, 2, 3},
  {4, 5, 6},
  {7, 8, 9},
}

for i = 1, 3 do
  for j = 1, 3 do
    io.write(matrix[i][j] .. " ")
  end
  print()
end
```

## Nested Dictionary

```lua
local config = {
  server = {
    host = "localhost",
    port = 8080,
    ssl = true
  },
  database = {
    host = "db.example.com",
    name = "mydb",
    user = "admin"
  }
}

print(config.server.host)
print(config.database.name)
```

## Mixed Structure

```lua
local data = {
  name = "project",
  version = "1.0",
  tags = {"lua", "programming"},
  settings = {
    debug = true,
    timeout = 30
  },
  authors = {
    {name = "Saeed", role = "lead"},
    {name = "Ali", role = "dev"}
  }
}
```

## Traverse Nested

```lua
local function traverse(t, indent)
  indent = indent or 0
  local prefix = string.rep("  ", indent)
  for k, v in pairs(t) do
    if type(v) == "table" then
      print(prefix .. k .. ":")
      traverse(v, indent + 1)
    else
      print(prefix .. k .. ": " .. tostring(v))
    end
  end
end

traverse(data)
```

## کد این جلسه

`code/main.lua` nested tables را نشان می‌دهد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
