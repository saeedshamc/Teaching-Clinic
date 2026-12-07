# پاسخ تمرین‌های جلسه ۴۷

## آسان
```ruby
class Person
  define_method(:greet) { "Hello!" }
end
```

### ۲. send
```ruby
calc.send(:add, 5, 3)  # => 8
calc.public_send(:add, 5, 3)  # => 8
```

## متوسط
```ruby
%i[add subtract multiply].each do |op|
  define_method(op) { |a, b| a.send(op, b) }
end
```

### ۴. define_singleton_method
```ruby
person.define_singleton_method(:greet) { "Hello!" }
```

## سخت
```ruby
def register(name, &block)
  @commands[name] = block
  define_singleton_method("cmd_#{name}") { |*args| @commands[name].call(*args) }
end
```

### ۶. Validation
```ruby
def self.validates(*fields, &block)
  fields.each do |field|
    define_method("validate_#{field}") do
      block.call(instance_variable_get("@#{field}"))
    end
  end
end
```
