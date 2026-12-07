# جلسه ۳۸ — initialize و new

## اهداف یادگیری
- `initialize` متد constructor است
- `new` یک instance می‌سازد و initialize را صدا می‌زند
- Overloading با default arguments
- Keyword arguments
- `allocate` و manual initialization
- Initialization hooks

## initialize و new

```ruby
# basic initialize
class Person
  def initialize(name, age)
    @name = name
    @age = age
  end
end

alice = Person.new("Alice", 30)

# new = allocate + initialize
# معادل:
# obj = Person.allocate
# obj.send(:initialize, "Alice", 30)

# initialize private است — نمی‌توان مستقیم صدا زد
alice.initialize("Bob", 25)  # => NoMethodError (private method)
```

## Default Arguments

```ruby
# default arguments
class Person
  def initialize(name, age = 0, city = "Unknown")
    @name = name
    @age = age
    @city = city
  end

  def info
    "#{@name}, #{@age}, #{@city}"
  end
end

Person.new("Alice").info           # => Alice, 0, Unknown
Person.new("Alice", 30).info        # => Alice, 30, Unknown
Person.new("Alice", 30, "Tehran").info # => Alice, 30, Tehran
```

## Keyword Arguments

```ruby
# keyword arguments
class Person
  def initialize(name:, age:, city: "Unknown")
    @name = name
    @age = age
    @city = city
  end
end

Person.new(name: "Alice", age: 30, city: "Tehran")
Person.new(name: "Bob", age: 25)  # city = "Unknown"

# mix positional and keyword
class Product
  def initialize(name, price:, quantity: 1)
    @name = name
    @price = price
    @quantity = quantity
  end
end

Product.new("Book", price: 100, quantity: 5)
```

## Splat و Block در initialize

```ruby
# splat arguments
class Vector
  def initialize(*components)
    @components = components
  end

  def magnitude
    Math.sqrt(@components.map { |c| c**2 }.sum)
  end
end

v = Vector.new(3, 4)
puts v.magnitude  # => 5.0

# block در initialize
class Config
  def initialize(&block)
    @settings = {}
    instance_eval(&block) if block
  end

  def method_missing(name, *args)
    if name.to_s.end_with?("=")
      @settings[name.to_s.chomp("=").to_sym] = args.first
    else
      @settings[name]
    end
  end
end

config = Config.new do
  self.debug = true
  self.port = 8080
end
```

## allocate و Manual Init

```ruby
# allocate — object بدون initialize
obj = Person.allocate
obj.send(:initialize, "Alice", 30)  # manual init

# frozen objects
class Immutable
  def initialize(value)
    @value = value
    freeze
  end

  attr_reader :value
end

obj = Immutable.new(42)
obj.value = 100  # => RuntimeError (can't modify frozen)

# freeze در initialize
class SafeString
  def initialize(str)
    @str = str.dup.freeze
  end

  attr_reader :str
end
```

## Initialization Hooks

```ruby
# hook methods
class Base
  def initialize
    setup
    validate
  end

  private

  def setup
    puts "setup"
  end

  def validate
    puts "validate"
  end
end

class Child < Base
  private

  def setup
    puts "child setup"
  end

  def validate
    puts "child validate"
  end
end

Child.new
# => child setup
#    child validate
```

## new Override

```ruby
# override new برای custom object creation
class Singleton
  @instance = nil

  def self.new
    @instance ||= allocate.tap { |obj| obj.send(:initialize) }
  end

  private

  def initialize
    puts "Singleton created"
  end
end

s1 = Singleton.new
s2 = Singleton.new
puts s1.equal?(s2)  # => true
```

## Practical Patterns

### Builder Pattern

```ruby
class UserBuilder
  def initialize
    @user = {}
  end

  def name(name)
    @user[:name] = name
    self
  end

  def email(email)
    @user[:email] = email
    self
  end

  def build
    @user
  end
end

user = UserBuilder.new
  .name("Alice")
  .email("alice@example.com")
  .build
```

### Factory Method

```ruby
class Animal
  def self.create(type)
    case type
    when :dog then Dog.new
    when :cat then Cat.new
    else raise "Unknown type"
    end
  end
end
```

## کد این جلسه

`code/main.rb` — دمو initialize و new.
