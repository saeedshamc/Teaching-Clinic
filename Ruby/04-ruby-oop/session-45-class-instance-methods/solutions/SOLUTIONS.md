# پاسخ تمرین‌های جلسه ۴۵

## آسان
```ruby
class Person
  def greet; "Hello"; end
  def self.species; "Human"; end
end
```

### ۲. self.
```ruby
class Person
  def self.create(name); new(name); end
end
```

## متوسط
```ruby
class Animal
  def self.create(type, name)
    case type
    when :dog then Dog.new(name)
    end
  end
end
```

### ۴. class << self
```ruby
class Config
  class << self
    attr_accessor :debug
    def load(file); end
  end
end
```

## سخت
```ruby
class Singleton
  @instance = nil
  class << self
    def instance
      @instance ||= new
    end
  end
end
```

### ۶. Registry
```ruby
class Plugin
  @plugins = {}
  class << self
    def register(name, klass); @plugins[name] = klass; end
    def get(name); @plugins[name]; end
  end
end
```
