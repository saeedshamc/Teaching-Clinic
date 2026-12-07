# جلسه ۷۰ — `assert` و Error Propagation

## اهداف یادگیری
- `assert` برای preconditions
- error propagation با context
- error levels (`error(msg, level)`)
- best practices برای errors

## پیش‌نیازها
- جلسه‌های ۱ تا ۶۹

## `assert`

```lua
assert(value, "message")  -- اگر value falsy باشد error می‌دهد
assert(x > 0, "x must be positive")
```

معادل `if not value then error(msg) end` ولی کوتاه‌تر.

## `error` levels

```lua
error("msg")        -- level 1: error location
error("msg", 0)     -- بدون location info
error("msg", 2)     -- level 2: caller's caller
```

## Best practices

- از `assert` برای programmer errors استفاده کنید
- از `error` برای runtime errors استفاده کنید
- error messages باید descriptive باشند
- error objects برای complex errors

## کد این جلسه

`code/main.lua` assert و error propagation را نشان می‌دهد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
