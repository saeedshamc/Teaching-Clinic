# پاسخ تمرین‌های جلسه ۴۲

## آسان
```ruby
module ClassMethods
  def describe; "I am #{self.class}"; end
end
class Person
  extend ClassMethods
end
```

### ۲. prepend
```ruby
module Logging
  def process
    puts "Before"
    super
    puts "After"
  end
end
class Service
  prepend Logging
end
```

## متوسط
```ruby
# include: module after class in lookup
# prepend: module before class in lookup
```

### ۴. extend for object
```ruby
obj = Object.new
obj.extend(Logging)
obj.log("test")
```

## سخت
```ruby
module Plugin
  def self.included(base)
    base.extend(ClassMethods)
  end
end
```

### ۶. Cacheable
```ruby
module Cacheable
  def fetch(key)
    @cache ||= {}
    return @cache[key] if @cache.key?(key)
    @cache[key] = super
  end
end
```
