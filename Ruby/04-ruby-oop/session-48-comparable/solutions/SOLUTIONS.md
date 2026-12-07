# پاسخ تمرین‌های جلسه ۴۸

## آسان
```ruby
class Temperature
  include Comparable
  attr_reader :celsius
  def initialize(c); @celsius = c; end
  def <=>(other); celsius <=> other.celsius; end
end
```

### ۲. <=>
```ruby
def <=>(other)
  [major, minor, patch] <=> [other.major, other.minor, other.patch]
end
```

## متوسط
```ruby
def ==(other)
  other.is_a?(Person) && @name == other.name
end
def eql?(other); self == other; end
def hash; [@name].hash; end
```

### ۴. Multiple criteria
```ruby
def <=>(other)
  result = price <=> other.price
  result == 0 ? rating <=> other.rating : result
end
```

## سخت
```ruby
class Version
  include Comparable
  def <=>(other)
    [major, minor, patch] <=> [other.major, other.minor, other.patch]
  end
end
```

### ۶. Range
```ruby
t1 = Temperature.new(20)
t2 = Temperature.new(30)
range = t1..t2
range.cover?(Temperature.new(25))  # => true
```
