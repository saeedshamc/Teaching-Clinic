# پاسخ تمرین‌های جلسه ۴۱

## آسان
```ruby
module Greetings
  def hello; puts "Hello!"; end
end
class Person
  include Greetings
end
```

### ۲. extend
```ruby
module ClassMethods
  def describe; "I am #{self.class}"; end
end
class Person
  extend ClassMethods
end
```

## متوسط
```ruby
module MathUtils
  def self.square(x); x * x; end
end
```

### ۴. Namespace
```ruby
module MyApp
  module Models
    class User; end
  end
end
```

## سخت
```ruby
module Hookable
  def self.included(base)
    base.extend(ClassMethods)
  end
end
```

### ۶. Plugin system
```ruby
module Plugins
  def self.register(name, &block)
    @plugins[name] = block
  end
end
```
