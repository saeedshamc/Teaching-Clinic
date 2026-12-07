# پاسخ تمرین‌های جلسه ۵۴

## آسان
```ruby
class Entity
  include Identifiable
  include Timestampable
end
class Product < Entity; end
```

### ۲. Mixins
```ruby
module Taggable
  def add_tag(tag); @tags << tag; end
end
```

## متوسط
```ruby
class ProductBuilder
  def name(value); @name = value; self; end
  def build; Product.new(self); end
end
```

### ۴. Comparable
```ruby
class Product
  include Comparable
  def <=>(other); price <=> other.price; end
end
```

## سخت
```ruby
def method_missing(name, *args)
  if name.to_s =~ /^find_by_(\w+)$/
    @products.find { |p| p.send($1) == args.first }
  end
end
```

### ۶. Decorator
```ruby
class LoggingDecorator
  def initialize(service); @service = service; end
  def process(data)
    puts "Processing #{data}"
    @service.process(data)
  end
end
```
