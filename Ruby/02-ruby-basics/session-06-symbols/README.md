# جلسه ۶ — Symbols

## اهداف یادگیری
- Symbol چیست و چه فرقی با String دارد
- ساخت Symbol و مقایسه
- Symbolها به‌عنوان key در Hash و Enum
- Symbolها در متدها و keyword arguments
- Performance و Memory

## Symbol چیست؟

Symbol یک رشتهٔ immutable و interned است. هر دو symbol با نام یکسان در حافظه فقط یک بار ذخیره می‌شوند.

```ruby
:name          # => :name
:name.inspect  # => ":name"
:name.class    # => Symbol
:name.frozen?  # => true
```

## Symbol vs String

| Symbol | String |
|---|---|
| Immutable | Mutable |
| Interned (یک نمونه در حافظه) | هر بار object جدید |
| سریع‌تر برای مقایسه | کندتر |
| مناسب برای identifiers | مناسب برای داده |
| `:name` | `"name"` |

```ruby
:hello.equal?(:hello)   # => true (همان object)
"hello".equal?("hello") # => false (objectهای متفاوت)

:hello == "hello"       # => false (مقایسهٔ نوع هم)
:hello.to_s             # => "hello"
"hello".to_sym          # => :hello
```

## ساخت Symbol

```ruby
:name                    # literal
"name".to_sym           # از string
:name.to_s.to_sym        # از string دیگر

# dynamic
method_name = "save"
:"#{method_name}_user"   # => :save_user
```

## Symbolها در Hash

```ruby
# قبل از Ruby 1.9 syntax قدیمی
{:name => "Alice", :age => 30}

# syntax جدید
{name: "Alice", age: 30}   # کلیدها symbol هستند

hash = { name: "Alice", age: 30 }
hash[:name]   # => "Alice"
hash["name"]   # => nil (کلید string نیست!)

# تبدیل
hash.keys    # => [:name, :age]
hash.keys.map(&:to_s)  # => ["name", "age"]
```

## Symbolها به‌عنوان Enum

```ruby
class Status
  PENDING = :pending
  ACTIVE = :active
  DONE = :done
end

status = Status::ACTIVE
puts status   # => active
```

## Symbolها در متدها

```ruby
# symbol به‌عنوان پارامتر
class User
  attr_reader :name, :email

  def initialize(name, email)
    @name = name
    @email = email
  end
end

# symbol به‌عنوان method name
class Calculator
  def method_missing(method_name, *args)
    if method_name.to_s.start_with?("add_")
      puts "Adding!"
    else
      super
    end
  end

  def respond_to_missing?(method_name, include_private = false)
    method_name.to_s.start_with?("add_") || super
  end
end

calc = Calculator.new
calc.add_something  # => Adding!
```

## Keyword Arguments با Symbol

```ruby
def greet(name:, age: 0, city: "Unknown")
  puts "#{name}, #{age}, #{city}"
end

greet(name: "Alice", age: 30)
greet(name: "Bob", city: "Tehran")

# **kwargs برای dynamic keywords
def process(**options)
  options.each { |k, v| puts "#{k}: #{v}" }
end

process(name: "Alice", active: true, score: 95)
```

## Symbolها در Case/When

```ruby
status = :active

case status
when :pending
  puts "Pending"
when :active
  puts "Active"
when :done
  puts "Done"
else
  puts "Unknown"
end
```

## Performance

```ruby
# benchmark: symbol vs string comparison
require 'benchmark'

sym1 = :hello
sym2 = :hello
str1 = "hello"
str2 = "hello"

puts Benchmark.measure {
  1_000_000.times { sym1 == sym2 }
}

puts Benchmark.measure {
  1_000_000.times { str1 == str2 }
}
# Symbol سریع‌تر است چون interned است
```

## Memory

```ruby
# Symbolها در Symbol Table ذخیره می‌شوند
# تا وقتی برنامه اجراست در حافظه می‌مانند
# تعداد symbolها را محدود نگه دارید!

# بد: dynamic symbols در loop
params.each { |k, v| define_method("#{k}_getter") { instance_variable_get("@#{k}") } }
# هر key یک symbol جدید می‌سازد — potential memory leak

# خوب: محدود کردن symbolها
ALLOWED_KEYS = %i[name email age].freeze
params.slice(*ALLOWED_KEYS).each { |k, v| ... }
```

## کد این جلسه

`code/main.rb` — دمو symbols.
