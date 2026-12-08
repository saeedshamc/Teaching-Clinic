# پروژه جلسه ۹۲ — Config DSL با class_eval

## صورت مسئله
یک سیستم پیکربندی بسازید که:

1. `ConfigDSL` class با `define(name, &block)` که کلاس‌های پیکربندی می‌سازد
2. هر کلاس config فیلدهایش را با `attr_accessor` تعریف کند
3. `validate` متد برای validation rules داشته باشد
4. `to_h` برای serialize به hash
5. یک نمونه config برای `Database` و یکی برای `Server` بسازید و تست کنید

## مثال استفاده
```ruby
DatabaseConfig = ConfigDSL.define(:DatabaseConfig) do
  attr_accessor :host, :port, :name

  validate { host.present? }
  validate { port.between?(1, 65535) }
end

db = DatabaseConfig.new
db.host = "localhost"
db.port = 5432
db.name = "mydb"
puts db.to_h
```

##rubric ارزیابی
- [ ] `ConfigDSL.define` کلاس می‌سازد
- [ ] `attr_accessor` کار می‌کند
- [ ] `validate` rules را ذخیره می‌کند
- [ ] `to_h` serialize می‌کند
- [ ] `valid?` validation را اجرا می‌کند
