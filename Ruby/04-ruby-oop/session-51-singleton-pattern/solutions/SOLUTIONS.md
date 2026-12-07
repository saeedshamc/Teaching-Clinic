# پاسخ تمرین‌های جلسه ۵۱

## آسان
```ruby
class Config
  @instance = nil
  class << self
    def instance
      @instance ||= new
    end
  end
end
```

### ۲. new override
```ruby
class Singleton
  @instance = nil
  def self.new
    @instance ||= allocate.tap { |obj| obj.send(:initialize) }
  end
end
```

## متوسط
```ruby
@mutex = Mutex.new
def self.instance
  @mutex.synchronize { @instance ||= new }
end
```

### ۴. Module mixin
```ruby
module Singleton
  def self.included(base)
    base.class_eval do
      def self.instance
        @instance ||= new
      end
    end
  end
end
```

## سخت
```ruby
class Logger
  def info(msg); log(:info, msg); end
  def error(msg); log(:error, msg); end
end
```

### ۶. Cache with TTL
```ruby
def set(key, value, ttl = @ttl)
  @store[key] = {value: value, expires: Time.now + ttl}
end
def get(key)
  entry = @store[key]
  return nil if entry[:expires] < Time.now
  entry[:value]
end
```
