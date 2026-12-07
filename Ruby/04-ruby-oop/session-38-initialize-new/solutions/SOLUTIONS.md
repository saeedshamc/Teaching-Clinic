# پاسخ تمرین‌های جلسه ۳۸

## آسان
```ruby
class Person
  def initialize(name, age = 0, city = "Unknown")
    @name = name
    @age = age
    @city = city
  end
end
```

### ۲. Keyword arguments
```ruby
class Person
  def initialize(name:, age:, city: "Unknown")
    @name = name
    @age = age
    @city = city
  end
end
```

## متوسط
```ruby
obj = Person.allocate
obj.send(:initialize, "Alice", 30)
```

### ۴. Builder
```ruby
class UserBuilder
  def initialize; @user = {}; end
  def name(n); @user[:name] = n; self; end
  def email(e); @user[:email] = e; self; end
  def build; @user; end
end
```

## سخت
```ruby
class Base
  def initialize
    setup
    validate
  end
  private
  def setup; end
  def validate; end
end
```

### ۶. Singleton new
```ruby
class Singleton
  @instance = nil
  def self.new
    @instance ||= allocate.tap { |obj| obj.send(:initialize) }
  end
  private
  def initialize; end
end
```
