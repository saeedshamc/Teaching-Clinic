# جلسه ۱۱ — if / elseif / else

## اهداف یادگیری
- ساختار if در Lua
- elseif و else
- nested if
- if expression (Lua 5.4 ندارد — workaround)
- best practices

## پیش‌نیازها
- جلسه‌های ۱–۱۰

## ساختار if

```lua
if condition then
  -- code
end
```

```lua
if x > 0 then
  print("positive")
elseif x < 0 then
  print("negative")
else
  print("zero")
end
```

## مثال‌ها

```lua
local age = 25

if age >= 18 then
  print("adult")
elseif age >= 13 then
  print("teenager")
else
  print("child")
end
```

## Nested if

```lua
if x > 0 then
  if y > 0 then
    print("both positive")
  else
    print("x positive, y not")
  end
else
  print("x not positive")
end
```

## if با مقادیر غیر boolean

```lua
local name = "Saeed"
if name then  -- truthy
  print("name exists")
end

local count = 0
if count then  -- صفر truthy است!
  print("count is truthy")
end
```

## Ternary-like با and/or

Lua if expression ندارد، ولی می‌توان با and/or شبیه‌سازی کرد:

```lua
-- به‌جای: result = condition ? a : b
local result = condition and a or b

-- مثال
local age = 20
local status = age >= 18 and "adult" or "minor"
print(status)  -- "adult"
```

## Best practices

1. **شرط را ساده نگه دارید** — از nested if زیاد استفاده نکنید
2. **early return** برای flat structure
3. **elseif برای mutually exclusive**
4. **and/or برای simple ternary**

## کد این جلسه

`code/main.lua` if/elseif/else را نشان می‌دهد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
