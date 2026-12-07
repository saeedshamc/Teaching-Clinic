# جلسه ۱۵ — break و goto

## اهداف یادگیری
- `break` برای خروج از loop
- `goto` برای پرش (Lua 5.2+)
- label syntax
- محدودیت‌های goto
- best practices

## پیش‌نیازها
- جلسه‌های ۱–۱۴

## break — خروج از loop

```lua
for i = 1, 10 do
  if i == 5 then break end
  print(i)  -- 1 2 3 4
end
```

## break در nested loops

```lua
for i = 1, 3 do
  for j = 1, 3 do
    if j == 2 then break end  -- فقط inner loop را می‌شکند
    print(i, j)
  end
end
```

## goto — پرش به label

```lua
local i = 1
::top::
print(i)
i = i + 1
if i <= 5 then goto top end
```

## label syntax

```lua
::label_name::
-- code
goto label_name
```

## محدودیت‌های goto

```lua
-- نمی‌توان به داخل block پرش کرد
for i = 1, 10 do
  goto inside  -- ERROR!
  ::inside::
  print(i)
end

-- نمی‌توان از داخل function به بیرون پرش کرد
local function f()
  goto out  -- ERROR!
end
::out::
```

## goto برای error handling

```lua
local function process(data)
  if not data then goto cleanup end
  if type(data) ~= "table" then goto cleanup end
  -- process...
  ::cleanup::
  print("done")
end
```

## break vs goto

| break | goto |
|---|---|
| فقط loop را می‌شکند | به هر label می‌رود |
| ساده | قدرتمند ولی خطرناک |
| preferred | برای edge cases |

## کد این جلسه

`code/main.lua` break و goto را نشان می‌دهد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
