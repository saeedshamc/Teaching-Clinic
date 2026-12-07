# جلسه ۱۳ — for عددی (Numeric For)

## اهداف یادگیری
- `for i = start, stop, step do ... end`
- step مثبت و منفی
- float step
- محدودهٔ اجرا و edge cases
- numeric for vs while

## پیش‌نیازها
- جلسه‌های ۱–۱۲

## ساختار for عددی

```lua
for i = start, stop, step do
  -- body
end
```

- `start`: مقدار اولیه (پیش‌فرض ۱)
- `stop`: مقدار نهایی (شامل)
- `step`: گام (پیش‌فرض ۱)

## مثال‌ها

```lua
for i = 1, 5 do
  print(i)  -- 1 2 3 4 5
end

for i = 10, 1, -1 do
  print(i)  -- 10 9 8 7 6 5 4 3 2 1
end

for i = 0, 1, 0.25 do
  print(i)  -- 0 0.25 0.5 0.75 1.0
end
```

## step منفی

```lua
for i = 5, 1, -1 do
  print(i)  -- 5 4 3 2 1
end

-- بدون step منفی کار نمی‌کند
for i = 1, 5, -1 do
  -- اجرا نمی‌شود (1 > 5 با step منفی)
end
```

## float step

```lua
for i = 0, 1, 0.1 do
  io.write(string.format("%.1f ", i))
end
-- 0.0 0.1 0.2 ... 1.0 (ممکن است floating point error داشته باشد)
```

## numeric for vs while

| numeric for | while |
|---|---|
| counter داخلی | counter خارجی |
| start/stop/step | condition |
| برای شمارش | برای condition پیچیده |
| سریع‌تر | انعطاف‌پذیرتر |

## edge cases

```lua
for i = 1, 0 do end      -- اجرا نمی‌شود
for i = 0, 10, 3 do end  -- 0 3 6 9
for i = 10, 0, -3 do end -- 10 7 4 1
```

## متغیر loop

```lua
for i = 1, 3 do
  local x = i * 2
  print(x)
end
-- i در اینجا nil است (scope محدود)
```

## کد این جلسه

`code/main.lua` numeric for را نشان می‌دهد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
