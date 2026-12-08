# پروژه جلسه ۹۰ — Task DSL با define_method

## صورت مسئله
کلاس `Task` بسازید که:

1. وضعیت‌های مختلف (`:pending`, `:in_progress`, `:done`, `:cancelled`) را با `define_method` بسازد —
   برای هر وضعیت متد `mark_as_<status>` و predicate `<status>?` وجود داشته باشد.
2. `method_added` hook داشته باشد که متدهای داینامیک را لاگ کند.
3. با `Task.new` و اتصال به state machine ساده کار کند: transitionهای معتبر را enforce کند
   (مثلاً از `:done` نمی‌توان به `:pending` برگشت).
4. یک `describe` متد بسازید که خلاصه وضعیت فعلی را برگرداند.

## خروجی مورد انتظار
```
Task created: #<Task:0x... status=:pending>
Marked as in_progress: true
Invalid transition done→pending: false
Current: in_progress
```

## راهنمایی
- `define_method` در حلقه روی `%i[pending in_progress done cancelled]`
- closure روی `valid_transitions` hash
- `method_added` برای لاگ کردن

##rubric ارزیابی
- [ ] همهٔ ۴ وضعیت متدهای getter/setter/predicate دارند
- [ ] transitionهای نامعتبر رد می‌شوند
- [ ] `method_added` کار می‌کند
- [ ] `describe` درست کار می‌کند
