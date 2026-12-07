# پاسخ تمرین‌های جلسه ۴۳

## آسان
```ruby
module Enumerable
  def each; raise NotImplementedError; end
  def map
    result = []
    each { |item| result << yield(item) }
    result
  end
end
```

### ۲. Composition
```ruby
module Walkable; def walk; end; end
module Swimmable; def swim; end; end
class Dog
  include Walkable
  include Swimmable
end
```

## متوسط
```ruby
module Taggable
  def tag_list; @tags&.join(", "); end
  def add_tag(tag); @tags ||= []; @tags << tag; end
end
```

### ۴. Practical mixins
```ruby
module Loggable
  def log(msg); puts "[LOG] #{msg}"; end
end
module Timestampable
  def created_at; @created_at ||= Time.now; end
end
```

## سخت
```ruby
module Plugin
  def self.register(name); @plugins[name] = true; end
end
```

### ۶. Anti-patterns
- Mixin با side effects → از hooks با احتیاط استفاده کنید
- Mixin با complex dependencies → explicit include
