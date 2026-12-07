# جلسه ۳۸ — initialize و new Demo
puts "=== initialize و new ==="

# basic initialize
puts "\n--- Basic initialize ---"
class Person
  def initialize(name, age)
    @name = name
    @age = age
  end

  def info
    "#{@name}, #{@age}"
  end
end

alice = Person.new("Alice", 30)
puts "info: #{alice.info}"

begin
  alice.initialize("Bob", 25)
rescue NoMethodError => e
  puts "  Cannot call initialize directly: #{e.message}"
end

# default arguments
puts "\n--- Default Arguments ---"
class Person2
  def initialize(name, age = 0, city = "Unknown")
    @name = name
    @age = age
    @city = city
  end

  def info
    "#{@name}, #{@age}, #{@city}"
  end
end

puts Person2.new("Alice").info
puts Person2.new("Alice", 30).info
puts Person2.new("Alice", 30, "Tehran").info

# keyword arguments
puts "\n--- Keyword Arguments ---"
class Person3
  def initialize(name:, age:, city: "Unknown")
    @name = name
    @age = age
    @city = city
  end

  def info
    "#{@name}, #{@age}, #{@city}"
  end
end

puts Person3.new(name: "Alice", age: 30, city: "Tehran").info
puts Person3.new(name: "Bob", age: 25).info

class Product
  def initialize(name, price:, quantity: 1)
    @name = name
    @price = price
    @quantity = quantity
  end

  def info
    "#{@name}: $#{@price} x #{@quantity}"
  end
end

puts Product.new("Book", price: 100, quantity: 5).info

# splat and block
puts "\n--- Splat and Block ---"
class Vector
  def initialize(*components)
    @components = components
  end

  def magnitude
    Math.sqrt(@components.map { |c| c**2 }.sum)
  end
end

v = Vector.new(3, 4)
puts "magnitude: #{v.magnitude}"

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
puts "debug: #{config.debug}"
puts "port: #{config.port}"

# allocate and manual init
puts "\n--- allocate and Manual Init ---"
class SimplePerson
  attr_reader :name, :age

  def initialize(name, age)
    @name = name
    @age = age
  end
end

obj = SimplePerson.allocate
obj.send(:initialize, "Manual", 40)
puts "manual: #{obj.name}, #{obj.age}"

# frozen objects
puts "\n--- Frozen Objects ---"
class Immutable
  def initialize(value)
    @value = value
    freeze
  end

  attr_reader :value
end

obj = Immutable.new(42)
puts "value: #{obj.value}"
begin
  obj.instance_variable_set(:@value, 100)
rescue RuntimeError => e
  puts "  Cannot modify frozen: #{e.message}"
end

# initialization hooks
puts "\n--- Initialization Hooks ---"
class Base
  def initialize
    setup
    validate
  end

  private

  def setup
    puts "  setup"
  end

  def validate
    puts "  validate"
  end
end

class Child < Base
  private

  def setup
    puts "  child setup"
  end

  def validate
    puts "  child validate"
  end
end

Child.new

# new override
puts "\n--- new Override ---"
class Singleton2
  @instance = nil

  def self.new
    @instance ||= allocate.tap { |obj| obj.send(:initialize) }
  end

  private

  def initialize
    puts "  Singleton2 created"
  end
end

s1 = Singleton2.new
s2 = Singleton2.new
puts "same instance: #{s1.equal?(s2)}"

# builder pattern
puts "\n--- Builder Pattern ---"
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
puts "user: #{user.inspect}"

puts "\nSESSION38-OK"
