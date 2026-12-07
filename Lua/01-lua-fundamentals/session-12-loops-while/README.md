# جلسه ۱۲ — while و repeat/until

## اهداف یادگیری
- `while` loop
- `repeat/until` loop
- `break` برای خروج
- nested loops
- loop control

## پیش‌نیازها
- جلسه‌های ۱–۱۱

## while loop

```lua
local i = 1
while i <= 5 do
  print(i)
  i = i + 1
end
```

## while با complex condition

```lua
local n = 1
while n < 100 do
  n = n * 2
end
print(n)  -- 128
```

## repeat/until — حداقل یک بار اجرا

```lua
local i = 0
repeat
  i = i + 1
  print(i)
until i >= 5
```

**نکته**: `until` در پایان block قرار می‌گیرد، نه ابتدا.

## break — خروج از loop

```lua
for i = 1, 10 do
  if i == 5 then break end
  print(i)  -- 1 2 3 4
end
```

## nested loops

```lua
for i = 1, 3 do
  for j = 1, 3 do
    print(i, j)
  end
end
```

## loop control — flag pattern

```lua
local found = false
local i = 1
while not found and i <= 10 do
  if i * i == 25 then
    found = true
    print("found:", i)
  end
  i = i + 1
end
```

## کد این جلسه

`code/main.lua` while و repeat/until را نشان می‌دهد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
