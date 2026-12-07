# جلسه ۵۵ — مرور OOP و Anti-patterns

## اهداف یادگیری
- مرور همهٔ مفاهیم OOP فاز ۳
- SOLID principles
- Common anti-patterns و راه‌حل‌ها
- When to use inheritance vs composition
- Design patterns cheatsheet
- Capstone review

## مرور فاز ۳

### Classes و Objects

```ruby
class Person
  attr_accessor :name, :age

  def initialize(name, age)
    @name = name
    @age = age
  end

  def greet
    "Hello, I'm #{@name}"
  end
end
```

### attr_accessor/reader/writer

```ruby
class User
  attr_reader :id          # read-only
  attr_accessor :name      # read-write
  attr_writer :password    # write-only
end
```

### Inheritance و super

```ruby
class Animal
  def speak; "Some sound"; end
end

class Dog < Animal
  def speak
    super + " Woof!"
  end
end
```

### Modules و Mixins

```ruby
module Loggable
  def log(msg); puts "[LOG] #{msg}"; end
end

class Service
  include Loggable
end
```

### extend و prepend

```ruby
module ClassMethods
  def describe; "I am #{self.class}"; end
end

class Person
  extend ClassMethods  # class methods
end

module Logging
  def process
    puts "Before"
    super
    puts "After"
  end
end

class Service
  prepend Logging  # method interception
end
```

### method_missing و respond_to؟

```ruby
class Dynamic
  def method_missing(name, *args)
    if name.to_s.start_with?("get_")
      instance_variable_get("@#{name.to_s.sub("get_", "")}")
    else
      super
    end
  end

  def respond_to_missing?(name, include_private = false)
    name.to_s.start_with?("get_") || super
  end
end
```

### define_method و send

```ruby
class Product
  %i[name price].each do |attr|
    define_method(attr) { instance_variable_get("@#{attr}") }
    define_method("#{attr}=") { |v| instance_variable_set("@#{attr}", v) }
  end
end
```

### Comparable

```ruby
class Temperature
  include Comparable
  attr_reader :celsius
  def initialize(c); @celsius = c; end
  def <=>(other); celsius <=> other.celsius; end
end
```

### Enumerable Implementation

```ruby
class MyCollection
  include Enumerable
  def initialize(items); @items = items; end
  def each(&block); @items.each(&block); end
end
```

### Operator Overloading

```ruby
class Vector
  def +(other); Vector.new(@x + other.x, @y + other.y); end
  def ==(other); other.is_a?(Vector) && @x == other.x && @y == other.y; end
end
```

### Singleton Pattern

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

### Factory و Builder

```ruby
class AnimalFactory
  def self.create(type, name)
    case type
    when :dog then Dog.new(name)
    end
  end
end

class UserBuilder
  def name(value); @name = value; self; end
  def build; User.new(self); end
end
```

### Decorator و Adapter

```ruby
class LoggingDecorator
  def initialize(service); @service = service; end
  def process(data)
    puts "Processing #{data}"
    @service.process(data)
  end
end

class UserAdapter
  def initialize(legacy); @legacy = legacy; end
  def name; "#{@legacy.firstName} #{@legacy.lastName}"; end
end
```

## SOLID Principles

```ruby
# Single Responsibility — یک class یک responsibility
class User
  def save; end        # persistence
  def send_email; end  # notification — different responsibility!
end

# بهتر:
class User
  def save; end
end
class EmailService
  def send_email(user); end
end

# Open/Closed — open for extension, closed for modification
class Shape
  def area; raise NotImplementedError; end
end
class Circle < Shape
  def area; Math::PI * @radius**2; end
end

# Liskov Substitution — subclass باید قابل استفاده به جای parent باشد
class Bird
  def fly; end
end
class Penguin < Bird
  def fly; raise "Penguins can't fly"; end  # violates LSP!
end

# Interface Segregation — کوچکترین interface
module Walkable
  def walk; end
end
module Swimmable
  def swim; end
end
# Dog includes both, Fish only Swimmable — not forced to implement fly

# Dependency Inversion — depend on abstractions
class UserService
  def initialize(repository)
    @repository = repository  # depend on interface, not concrete
  end
end
```

## Common Anti-patterns

### God Object

```ruby
# BAD — class که همه‌چیز را می‌داند
class App
  def handle_request; end
  def save_to_db; end
  def send_email; end
  def generate_report; end
  def authenticate; end
end

# GOOD — separate responsibilities
class RequestHandler; end
class UserRepository; end
class EmailService; end
class ReportGenerator; end
class AuthService; end
```

### Feature Envy

```ruby
# BAD — method که بیشتر به object دیگر علاقه دارد
class Order
  def discount(user)
    user.loyalty_points * 0.01  # به User علاقه دارد
  end
end

# GOOD — move logic to User
class User
  def discount_rate
    loyalty_points * 0.01
  end
end
```

### Inappropriate Intimacy

```ruby
# BAD — classes که internals یکدیگر را می‌دانند
class A
  def method
    @b.instance_variable_get(:@secret)  # reaches into B
  end
end

# GOOD — encapsulation
class B
  attr_reader :secret
end
```

### Primitive Obsession

```ruby
# BAD — string برای date
class Event
  def initialize(name, date_string)
    @date_string = date_string  # "2024-01-15"
  end
end

# GOOD — proper type
require 'date'
class Event
  def initialize(name, date)
    @date = date  # Date object
  end
end
```

### Shotgun Surgery

```ruby
# BAD — تغییر کوچک نیاز به تغییر در چند class
class Dog
  def speak; "Woof"; end
end
class Cat
  def speak; "Meow"; end
end
# adding new animal requires changing all classes

# GOOD — polymorphism
class Animal
  def speak; raise NotImplementedError; end
end
class Dog < Animal; def speak; "Woof"; end; end
class Cat < Animal; def speak; "Meow"; end; end
```

## When to Use Inheritance vs Composition

```ruby
# Inheritance — "is-a" relationship
class Dog < Animal; end  # Dog is an Animal

# Composition — "has-a" relationship
class Car
  def initialize(engine)
    @engine = engine  # Car has an Engine
  end
end

# Mixin — shared behavior
module Loggable
  def log(msg); end
end
class User
  include Loggable  # User can log
end
```

## Design Patterns Cheatsheet

```ruby
# Singleton — one instance
class Config
  @instance = nil
  def self.instance; @instance ||= new; end
end

# Factory — create objects
class AnimalFactory
  def self.create(type); case type; when :dog then Dog.new; end; end
end

# Builder — complex objects
class UserBuilder
  def name(v); @name = v; self; end
  def build; User.new(self); end
end

# Decorator — add behavior
class LoggingDecorator
  def initialize(service); @service = service; end
end

# Adapter — interface conversion
class UserAdapter
  def initialize(legacy); @legacy = legacy; end
end

# Observer — event notification
class Publisher
  def subscribe(observer); @observers << observer; end
  def notify; @observers.each(&:update); end
end

# Strategy — interchangeable algorithms
class Sorter
  def initialize(strategy); @strategy = strategy; end
  def sort(data); @strategy.sort(data); end
end
```

## کد این جلسه

`code/main.rb` — دمو مرور OOP.
