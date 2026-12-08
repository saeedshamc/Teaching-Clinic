# پاسخ تمرین‌های جلسه ۹۰

## آسان

### ۱
```ruby
class ColorChecker
  %i[red green blue].each do |color|
    define_method("is_#{color}?") do
      self.color == color
    end
  end
  attr_accessor :color
end
```

### ۲
```ruby
method_name = "greet_#{ARGV[0] || 'world'}"
Object.define_method(method_name) { "hello" }
```

## متوسط

### ۳
```ruby
class Tracked
  @methods = []
  class << self
    attr_reader :methods

    def method_added(name)
      @methods << name
    end
  end

  def foo; end
  def bar; end
end
# Tracked.methods # => [:foo, :bar]
```

### ۴
```ruby
class HasProperties
  def self.property(name)
    define_method(name) { instance_variable_get("@#{name}") }
    define_method("#{name}=") { |v| instance_variable_set("@#{name}", v) }
  end
end
```

## سخت

### ۵
```ruby
class DynamicModel
  def self.build_from_config(config)
    config.each do |method_name, value|
      define_method(method_name) { value }
    end
  end
end
```

### ۶
```ruby
class Parent
  def hello; "parent"; end
end

class Child < Parent
  parent_method = Parent.instance_method(:hello)
  define_method(:hello) do
    "child + " + parent_method.bind(self).call
  end
end
```
