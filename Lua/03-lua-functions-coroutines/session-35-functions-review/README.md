# جلسه ۳۵ — مرور توابع و Coroutineها + Capstone نهایی فاز ۳

## اهداف یادگیری
- مرور کامل توابع: multiple returns، closures، varargs، callbacks
- مرور Coroutine API: create/resume/yield/status/wrap
- ترکیب توابع و coroutine در یک سیستم واقعی
- capstone نهایی فاز ۳

## پیش‌نیازها
- جلسه‌های ۲۱ تا ۳۴

## نکات کلیدی مرور

### توابع
```lua
local function multi()
  return 1, 2, 3  -- multiple returns
end

local function outer()
  local x = 10
  return function() return x end  -- closure
end

local function varargs(...)
  local args = {...}
end
```

### Coroutine
```lua
local co = coroutine.create(fn)
coroutine.resume(co, args)
coroutine.yield(values)
coroutine.status(co)  -- suspended/running/dead/normal
```

## کد این جلسه

`code/main.lua` مرور کامل + تست‌های ترکیبی است.
`project/solution/review_project.lua` capstone نهایی است.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
