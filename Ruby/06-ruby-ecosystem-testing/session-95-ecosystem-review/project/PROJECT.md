# پروژه جلسه ۹۵ — Mini Ruby Framework

## صورت مسئله
یک mini web framework بسازید که:

1. `route` DSL برای تعریف routes با `class_eval`
2. `method_missing` برای dispatch به handlers
3. `define_method` برای ساخت handler methods
4. `before_action` filters
5. Simple request/response objects
6. حداقل ۳ route با GET و POST

##rubric ارزیابی
- [ ] `MiniApp.route` DSL کار می‌کند
- [ ] `method_missing` برای dispatch
- [ ] `define_method` برای handlers
- [ ] `before_action` filters کار می‌کنند
- [ ] Request/Response objects ساده
- [ ] حداقل ۳ route مختلف
