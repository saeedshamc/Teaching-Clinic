# جلسه ۱۷ — Table به‌عنوان Dictionary

## اهداف یادگیری
- string keys در table
- `t.key` vs `t["key"]`
- nil vs false vs missing key
- iterate با pairs
- nested dictionaries

## پیش‌نیازها
- جلسه‌های ۱–۱۶

## ساخت dictionary

```lua
local t = {}                    -- خالی
local dict = {a = 1, b = 2}     -- با string keys
t.c = 3                         -- اضافه کردن
local t2 = {["key with space"] = "value"}  -- key با space
t2[1] = "number key"            -- mixed keys
```

## دسترسی به key ها

```lua
local dict = {name = "Saeed", age = 25}

print(dict.name)        -- Saeed (dot notation)
print(dict["name"])     -- Saeed (bracket notation)
print(dict.age)         -- 25
print(dict.missing)     -- nil
```

## nil vs false vs missing

```lua
local dict = {a = 1, b = false, c = nil}

print(dict.a)        -- 1
print(dict.b)        -- false
print(dict.c)        -- nil (key وجود ندارد)
print(dict.d)        -- nil (key وجود ندارد)

-- نمی‌توان nil را به‌عنوان value ذخیره کرد!
dict.e = nil  -- key حذف می‌شود
```

## iterate با pairs

```lua
local dict = {name = "Saeed", age = 25, city = "Tehran"}
for k, v in pairs(dict) do
  print(k, v)  -- ترتیب نامشخص
end
```

## sorted iteration

```lua
local keys = {}
for k in pairs(dict) do table.insert(keys, k) end
table.sort(keys)
for _, k in ipairs(keys) do
  print(k, dict[k])
end
```

## nested dictionaries

```lua
local user = {
  name = "Saeed",
  address = {
    city = "Tehran",
    zip = "12345"
  }
}
print(user.address.city)  -- Tehran
```

## کد این جلسه

`code/main.lua` dictionary را نشان می‌دهد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
