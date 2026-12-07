# جلسه ۴۵ — Class methods vs instance methods

## اهداف یادگیری
- Instance methods vs class methods
- `self.` برای class methods
- `def self.method` vs `def ClassName.method`
- Class instance variables (@@ و @ در class context)
- When to use class methods vs instance methods
- Factory methods و utility methods

## Instance Methods vs Class Methods

```ruby
class Person
  # instance method — روی instances کار می‌کند
  def greet
    "Hello, I'm #{self.name}"
  end

  # class method — روی class کار می‌کند
  def self.species
    "Human"
  end

  attr_accessor :name
end

person = Person.new
person.name = "Alice"

puts person.greet      # => Hello, I'm Alice
puts Person.species    # => Human

# person.species  # => NoMethodError
# Person.greet    # => NoMethodError (بدون instance)
```

## تعریف Class Methods

```ruby
class Person
  # روش ۱: def self.method
  def self.create(name)
    new(name)
  end

  # روش ۲: def ClassName.method
  def Person.species
    "Human"
  end

  # روش ۳: class << self
  class << self
    def version
      "1.0"
    end

    def default_name
      "Anonymous"
    end
  end
end

puts Person.create("Alice").name  # => Alice
puts Person.species               # => Human
puts Person.version               # => 1.0
puts Person.default_name          # => Anonymous
```

## Class Instance Variables

```ruby
class Counter
  @count = 0  # class instance variable

  def self.increment
    @count += 1
  end

  def self.count
    @count
  end

  def initialize
    @instance_count = 0  # instance variable
  end
end

Counter.increment
Counter.increment
puts Counter.count  # => 2

# @count در class context ≠ @count در instance context
# @@count shared بین همه
```

## Factory Methods

```ruby
class Animal
  def self.create(type, name)
    case type
    when :dog then Dog.new(name)
    when :cat then Cat.new(name)
    when :bird then Bird.new(name)
    else raise "Unknown type: #{type}"
    end
  end
end

class Dog < Animal
  def initialize(name)
    @name = name
  end
end

class Cat < Animal
  def initialize(name)
    @name = name
  end
end

class Bird < Animal
  def initialize(name)
    @name = name
  end
end

dog = Animal.create(:dog, "Buddy")
cat = Animal.create(:cat, "Whiskers")
puts dog.class  # => Dog
puts cat.class  # => Cat
```

## Utility Methods

```ruby
class String
  def self.to_snake_case(str)
    str.gsub(/([A-Z])/, '_\1').downcase
  end

  def self.to_camel_case(str)
    str.split('_').map(&:capitalize).join
  end
end

puts String.to_snake_case("HelloWorld")  # => hello_world
puts String.to_camel_case("hello_world") # => HelloWorld
```

## When to Use Class Methods

```ruby
class User
  # GOOD — class method برای factory
  def self.create(attrs)
    new(attrs[:name], attrs[:email])
  end

  # GOOD — class method برای utility
  def self.search(query)
    # search logic
  end

  # GOOD — class method برای statistics
  def self.count
    # count logic
  end

  # BAD — class method که به instance state نیاز دارد
  def self.update_name(name)
    # نمی‌تواند @name را تغییر دهد چون instance نیست
  end

  # GOOD — instance method برای state
  def update_name(name)
    @name = name
  end
end
```

## class << self

```ruby
class Config
  class << self
    attr_accessor :debug, :timeout

    def load(file)
      # load config
    end
  end
end

Config.debug = true
Config.timeout = 30
Config.load("config.yml")

# معادل:
# class Config
#   def self.debug; @debug; end
#   def self.debug=(v); @debug = v; end
#   def self.timeout; @timeout; end
#   def self.timeout=(v); @timeout = v; end
#   def self.load(file); end
# end
```

## Inheritance و Class Methods

```ruby
class Animal
  def self.species
    "Animal"
  end
end

class Dog < Animal
  def self.species
    "Dog"
  end
end

class Puppy < Dog
  # inherits Dog.species
end

puts Animal.species  # => Animal
puts Dog.species     # => Dog
puts Puppy.species   # => Dog (inherited)
```

## Practical Patterns

### Singleton با Class Methods

```ruby
class Config
  @instance = nil

  class << self
    def instance
      @instance ||= new
    end
  end

  def initialize
    @settings = {}
  end

  def [](key)
    @settings[key]
  end

  def []=(key, value)
    @settings[key] = value
  end
end

Config.instance[:debug] = true
puts Config.instance[:debug]  # => true
```

### Registry Pattern

```ruby
class Plugin
  @plugins = {}

  class << self
    def register(name, klass)
      @plugins[name] = klass
    end

    def get(name)
      @plugins[name]
    end

    def all
      @plugins
    end
  end
end

Plugin.register(:auth, AuthPlugin)
Plugin.register(:cache, CachePlugin)

puts Plugin.get(:auth)  # => AuthPlugin
puts Plugin.all.keys    # => [:auth, :cache]
```

## کد این جلسه

`code/main.rb` — دمو class methods vs instance methods.
