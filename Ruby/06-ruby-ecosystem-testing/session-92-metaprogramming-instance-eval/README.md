# جلسه ۹۲ — Metaprogramming: instance_eval، class_eval، module_eval

## اهداف یادگیری
- `instance_eval` / `instance_exec` — تغییر self روی یک object
- `class_eval` / `module_eval` — تغییر self روی یک کلاس/ماژول
- تفاوت `eval` با `*_eval` (string vs block)
- ساخت DSL با class_eval
- `class_variable_get/set` و دسترسی به ivar کلاس
- محدودیت‌ها و خطرات eval

## instance_eval vs instance_exec

```ruby
obj.instance_eval { self }        # self = obj
obj.instance_exec(arg) { |a| }    # می‌تواند آرگومان بگیرد
```

`instance_eval` با string هم کار می‌کند ولی خطرناک است (code injection).

## class_eval vs module_eval

هر دو روی کلاس/ماژول `self` را عوض می‌کنند. تفاوت تاریخی: `module_eval` روی Module کار می‌کند.

```ruby
class Foo; end
Foo.class_eval do
  def bar; "bar"; end
  CONST = 42
end
```

## self در eval blocks

```ruby
obj = Object.new
obj.instance_variable_set(:@name, "Ali")
obj.instance_eval do
  puts @name        # "Ali" — self = obj
  puts self.class   # Object
end
```

## DSL با class_eval

```ruby
class DSLBuilder
  def self.build(&block)
    klass = Class.new
    klass.class_eval(&block)
    klass
  end
end

klass = DSLBuilder.build do
  def hello; "hello"; end
end
```

## مقایسه eval family

| متد | target | self becomes | آرگومان block |
|---|---|---|---|
| `obj.instance_eval` | object | obj | نه |
| `obj.instance_exec` | object | obj | بله |
| `klass.class_eval` | class/module | klass | نه |
| `klass.module_eval` | module | module | نه |
| `eval(string)` | current binding | بدون تغییر | — |

## خطرات

- `eval(string)` → arbitrary code execution
- `instance_eval` با string روی object خارجی → دسترسی به ivarهای private
- همیشه block form را ترجیح دهید

## پروژه جلسه

`project/PROJECT.md` را بخوانید.
