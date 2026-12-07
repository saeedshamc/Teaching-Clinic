# جلسه ۴۷ — define_method و send

## اهداف یادگیری
- `define_method` برای dynamic method definition
- `send` و `public_send` برای dynamic dispatch
- `method` و `instance_method` برای method objects
- `define_singleton_method` برای singleton methods
- Practical use cases برای metaprogramming

## define_method

```ruby
class Person
  # conventional method
  def greet
    "Hello!"
  end

  # define_method — dynamic definition
  define_method(:farewell) do
    "Goodbye!"
  end

  # define_method with arguments
  define_method(:greet_with) do |name|
    "Hello, #{name}!"
  end
end

person = Person.new
puts person.greet         # => Hello!
puts person.farewell      # => Goodbye!
puts person.greet_with("Alice") # => Hello, Alice!
```

## define_method با Loop

```ruby
class Math
  # define methods dynamically
  %i[add subtract multiply divide].each do |operation|
    define_method(operation) do |a, b|
      case operation
      when :add then a + b
      when :subtract then a - b
      when :multiply then a * b
      when :divide then a / b
      end
    end
  end
end

math = Math.new
puts math.add(5, 3)        # => 8
puts math.subtract(5, 3)   # => 2
puts math.multiply(5, 3)   # => 15
puts math.divide(6, 3)     # => 2
```

## send و public_send

```ruby
class Calculator
  def add(a, b); a + b; end
  def subtract(a, b); a - b; end
  private
  def secret; "classified"; end
end

calc = Calculator.new

# send — می‌تواند private methods را صدا بزند
puts calc.send(:add, 5, 3)      # => 8
puts calc.send(:secret)          # => classified

# public_send — فقط public methods
puts calc.public_send(:add, 5, 3)  # => 8
# calc.public_send(:secret)  # => NoMethodError

# dynamic dispatch
operation = :add
puts calc.send(operation, 10, 5)  # => 15
```

## method و instance_method

```ruby
class Person
  def greet(name)
    "Hello, #{name}!"
  end

  def self.create
    new
  end
end

# instance_method — برای instance methods
method = Person.instance_method(:greet)
puts method.owner    # => Person
puts method.arity    # => 1

# bind به instance
person = Person.new
bound_method = method.bind(person)
puts bound_method.call("Alice")  # => Hello, Alice!

# method — برای class methods
class_method = Person.method(:create)
puts class_method.owner  # => Person
puts class_method.call    # => #<Person:0x...>
```

## define_singleton_method

```ruby
class Person
  attr_accessor :name
end

person = Person.new

# define singleton method برای یک instance خاص
person.define_singleton_method(:greet) do
  "Hello, I'm #{name}!"
end

puts person.greet  # => Hello, I'm !

# یا برای class
class MyClass
  def self.define_class_method(name, &block)
    define_singleton_method(name, &block)
  end
end

MyClass.define_class_method(:hello) { "Hello!" }
puts MyClass.hello  # => Hello!
```

## define_method با Closure

```ruby
class Counter
  # closure captures variables
  define_method(:increment) do
    @count = (@count || 0) + 1
  end

  define_method(:count) do
    @count || 0
  end
end

counter = Counter.new
counter.increment
counter.increment
puts counter.count  # => 2

# closure with parameters
class Multiplier
  def initialize(factor)
    @factor = factor
    define_singleton_method(:multiply) do |x|
      x * @factor
    end
  end
end

double = Multiplier.new(2)
triple = Multiplier.new(3)
puts double.multiply(5)  # => 10
puts triple.multiply(5)  # => 15
```

## Practical Patterns

### Attribute Definition

```ruby
class User
  # define attributes dynamically
  %i[name email age].each do |attr|
    define_method(attr) { instance_variable_get("@#{attr}") }
    define_method("#{attr}=") { |value| instance_variable_set("@#{attr}", value) }
  end
end

user = User.new
user.name = "Alice"
user.email = "alice@example.com"
puts user.name   # => Alice
puts user.email  # => alice@example.com
```

### Command Pattern

```ruby
class CommandHandler
  def initialize
    @commands = {}
  end

  def register(name, &block)
    @commands[name] = block
    define_singleton_method("cmd_#{name}") do |*args|
      @commands[name].call(*args)
    end
  end

  def execute(name, *args)
    method = "cmd_#{name}"
    if respond_to?(method)
      send(method, *args)
    else
      puts "Unknown command: #{name}"
    end
  end
end

handler = CommandHandler.new
handler.register(:start) { |service| puts "Starting #{service}" }
handler.register(:stop) { |service| puts "Stopping #{service}" }

handler.execute(:start, "web_server")
handler.execute(:stop, "web_server")
```

### Validation Framework

```ruby
class Validator
  def self.validates(*fields, &block)
    fields.each do |field|
      define_method("validate_#{field}") do
        value = instance_variable_get("@#{field}")
        block.call(value) if block
      end
    end
  end
end

class User
  include Validator

  validates :email do |value|
    raise "Invalid email" unless value.include?("@")
  end

  validates :age do |value|
    raise "Invalid age" if value < 0
  end

  attr_accessor :email, :age

  def initialize(email, age)
    @email = email
    @age = age
  end
end

user = User.new("alice@example.com", 30)
puts "Valid user created"
```

## کد این جلسه

`code/main.rb` — دمو define_method و send.
