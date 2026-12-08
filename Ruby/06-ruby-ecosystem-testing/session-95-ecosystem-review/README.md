# جلسه ۹۵ — مرور اکوسیستم Ruby و Testing

## اهداف یادگیری
- مرور کل فاز ۵: Gems، Bundler، Testing، Web Frameworks، Metaprogramming، Performance
- نقشهٔ راه از Ruby به Rails
- Best practices و anti-patterns
- آماده‌سازی برای فاز ۶ (پروژه‌های نهایی)

## مرور فاز ۵

### Gems و Bundler (۷۶–۷۷)
- `gem install`، `gem list`، `gem uninstall`
- `Gemfile` و `bundle install`
- `bundler` برای مدیریت dependencies
- versioning و semantic versioning

### Testing (۷۸–۸۴)
- **Minitest**: assertions، mocks، stubs
- **RSpec**: describe/context/it، matchers، doubles
- TDD workflow: red → green → refactor

### Web Frameworks (۸۵–۸۶)
- **Sinatra**: سبک، سریع، برای APIها
- routes، params، filters، helpers
- **Rack**: abstraction layer

### Rails (۸۷–۸۹)
- MVC architecture
- ActiveRecord models، associations، validations
- Controllers، strong params، RESTful
- ERB views، helpers، flash
- Integration testing

### Metaprogramming (۹۰–۹۲)
- `define_method` برای dynamic methods
- `method_missing` برای interception
- `instance_eval` / `class_eval` برای DSL
- `respond_to_missing?`

### Performance (۹۳)
- `Benchmark` و `Benchmark-ips`
- memoization
- frozen objects
- algorithmic optimization

## نقشهٔ راه

```
Ruby basics → OOP → Stdlib → Gems/Bundler → Testing → Web → Rails → Metaprogramming → Performance
```

## Best Practices

1. **Testing first** — TDD یا حداقل test بعد از هر feature
2. **DRY** — Don't Repeat Yourself
3. **YAGNI** — You Aren't Gonna Need It
4. **Frozen objects** برای constants
5. **Symbols** برای hash keys ثابت
6. **Memoization** برای expensive operations
7. **Error handling** — rescue specific exceptions
8. **Logging** — استفاده از Logger

## Anti-patterns

1. `eval` با string input
2. `method_missing` بدون `respond_to_missing?`
3. Too much metaprogramming — خوانایی مهم‌تر است
4. Premature optimization
5. Global state
6. Fat controllers در Rails

## پروژه جلسه

`project/PROJECT.md` را بخوانید — یک mini framework با best practices می‌سازید.
