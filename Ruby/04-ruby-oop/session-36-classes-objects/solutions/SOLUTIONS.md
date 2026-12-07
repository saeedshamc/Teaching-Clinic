# پاسخ تمرین‌های جلسه ۳۶

## آسان
```ruby
class Person
  def initialize(name, age)
    @name = name
    @age = age
  end
  def name; @name; end
  def age; @age; end
end
```

### ۲. Instance variables
```ruby
class Counter
  def initialize; @count = 0; end
  def increment; @count += 1; end
  def count; @count; end
end
```

## متوسط
```ruby
class MyClass
  puts self  # => MyClass
end
class Person
  def self.species; puts self; end  # => Person
end
```

### ۴. Custom ==
```ruby
class Point
  attr_reader :x, :y
  def initialize(x, y); @x = x; @y = y; end
  def ==(other)
    other.is_a?(Point) && @x == other.x && @y == other.y
  end
end
```

## سخت
```ruby
class Counter
  @@count = 0
  def initialize; @@count += 1; end
  def self.total; @@count; end
end
```

### ۶. Anonymous class
```ruby
klass = Class.new do
  def hello; puts "Hello!"; end
end
klass.new.hello
```
