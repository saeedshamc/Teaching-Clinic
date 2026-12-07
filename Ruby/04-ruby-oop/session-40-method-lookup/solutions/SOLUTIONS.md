# پاسخ تمرین‌های جلسه ۴۰

## آسان
```ruby
puts C.ancestors.inspect  # => [C, B, A, Object, Kernel, BasicObject]
```

### ۲. respond_to?
```ruby
person.respond_to?(:greet)  # => true
person.respond_to?(:private_method)  # => false
person.respond_to?(:private_method, true)  # => true
```

## متوسط
```ruby
calc.send(:add, 5, 3)  # => 8
calc.public_send(:add, 5, 3)  # => 8
```

### ۴. Method visibility
```ruby
class Visibility
  def public_method; end
  protected
  def protected_method; end
  private
  def private_method; end
end
```

## سخت
```ruby
Animal.public_instance_methods(false)
Animal.private_instance_methods(false)
```

### ۶. Command pattern
```ruby
def execute(command_name, *args)
  method = "cmd_#{command_name}"
  respond_to?(method, true) ? send(method, *args) : puts "Unknown"
end
```
