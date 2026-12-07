# پاسخ تمرین‌های جلسه ۳۷

## آسان
```ruby
class Person
  attr_reader :name, :age
  def initialize(name, age); @name = name; @age = age; end
end
```

### ۲. attr_accessor
```ruby
class Person
  attr_accessor :name, :age
  def initialize(name, age); @name = name; @age = age; end
end
```

## متوسط
```ruby
def fahrenheit
  (@celsius * 9 / 5) + 32
end
```

### ۴. Setter with validation
```ruby
def value=(new_value)
  raise "Invalid" if new_value < 0
  @value = new_value
end
```

## سخت
```ruby
protected
attr_accessor :balance
```

### ۶. Immutable
```ruby
class Point
  attr_reader :x, :y
  def initialize(x, y); @x = x; @y = y; end
  def move(dx, dy); Point.new(@x + dx, @y + dy); end
end
```
