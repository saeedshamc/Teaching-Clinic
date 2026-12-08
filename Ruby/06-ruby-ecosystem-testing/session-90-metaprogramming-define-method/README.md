# جلسه ۹۰ — Metaprogramming: define_method و ساخت داینامیک متدها

## اهداف یادگیری
- تفاوت `def` و `define_method`
- ساخت متد در runtime با closure
- DSL ساده با `define_method`
- `method_added` hook
- kapanış (closure) روی متدهای داینامیک
- محدودیت‌های `define_method` (private/protected، super)

## چرا define_method؟

`def` در parse time اجرا می‌شود و closure نمی‌گیرد. `define_method` یک block می‌گیرد —
block می‌تواند متغیرهای بیرونی را capture کند و در runtime ساخته شود.

## مثال پایه

```ruby
class Task
  TASK_TYPES = %i[urgent important normal]

  TASK_TYPES.each do |type|
    define_method("#{type}?") do
      priority == type
    end
  end
end
```

## تفاوت‌های کلیدی

| ویژگی | `def` | `define_method` |
|---|---|---|
| اجرا | parse time | runtime |
| closure روی متغیر بیرونی | نه | بله |
| نام متد داینامیک | نه | بله |
| `super` | بله | نه (مستقیم) |
| private/protected | بله | با symbol یا `define_method` + `private` |

## محدودیت super

```ruby
class Parent
  def hello; "parent"; end
end

class Child < Parent
  define_method(:hello) { "child" }  # super کار نمی‌کند به‌راحتی
end
```

برای super از `def` استفاده کنید یا `super()` را با `Module#instance_method` ترکیب کنید.

## method_added hook

وقتی متدی به کلاس اضافه می‌شود صدا زده می‌شود:

```ruby
class Instrumented
  def self.method_added(name)
    puts "متد #{name} اضافه شد"
  end

  def foo; end
end
```

## DSL با define_method

```ruby
class Validator
  def self.validates(*fields, &block)
    fields.each do |field|
      define_method("valid_#{field}?") do
        instance_exec(&block) || errors[field].empty?
      end
    end
  end
end
```

## پروژه جلسه

`project/PROJECT.md` را بخوانید و `project/solution/main.rb` را پیاده‌سازی کنید.
