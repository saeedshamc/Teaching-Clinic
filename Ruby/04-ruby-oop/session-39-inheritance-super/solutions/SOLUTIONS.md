# پاسخ تمرین‌های جلسه ۳۹

## آسان
```ruby
class Animal
  def speak; puts "Some sound"; end
end
class Dog < Animal
  def speak; puts "Woof!"; end
end
```

### ۲. super
```ruby
class Dog < Animal
  def initialize(name, breed)
    super(name)
    @breed = breed
  end
end
```

## متوسط
```ruby
class Circle < Shape
  def area
    Math::PI * @radius**2
  end
end
```

### ۴. is_a?
```ruby
dog.is_a?(Dog)     # => true
dog.is_a?(Animal)  # => true
dog.instance_of?(Dog)  # => true
```

## سخت
```ruby
class Shape
  def area
    raise NotImplementedError
  end
end
```

### ۶. Template method
```ruby
class DataProcessor
  def process
    data = extract
    transformed = transform(data)
    load(transformed)
  end
end
```
