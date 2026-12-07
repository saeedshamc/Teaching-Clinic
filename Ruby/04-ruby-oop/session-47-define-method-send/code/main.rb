# جلسه ۴۷ — define_method و send Demo
puts "=== define_method و send ==="

# define_method
puts "\n--- define_method ---"
class Person
  def greet
    "Hello!"
  end

  define_method(:farewell) do
    "Goodbye!"
  end

  define_method(:greet_with) do |name|
    "Hello, #{name}!"
  end
end

person = Person.new
puts "greet: #{person.greet}"
puts "farewell: #{person.farewell}"
puts "greet_with: #{person.greet_with("Alice")}"

# define_method with loop
puts "\n--- define_method with Loop ---"
class Math2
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

math = Math2.new
puts "add(5, 3): #{math.add(5, 3)}"
puts "subtract(5, 3): #{math.subtract(5, 3)}"
puts "multiply(5, 3): #{math.multiply(5, 3)}"
puts "divide(6, 3): #{math.divide(6, 3)}"

# send and public_send
puts "\n--- send and public_send ---"
class Calculator
  def add(a, b); a + b; end
  def subtract(a, b); a - b; end
  private
  def secret; "classified"; end
end

calc = Calculator.new
puts "send(:add, 5, 3): #{calc.send(:add, 5, 3)}"
puts "send(:secret): #{calc.send(:secret)}"
puts "public_send(:add, 5, 3): #{calc.public_send(:add, 5, 3)}"

begin
  calc.public_send(:secret)
rescue NoMethodError => e
  puts "  public_send private: #{e.message}"
end

operation = :add
puts "dynamic dispatch: #{calc.send(operation, 10, 5)}"
operation = :subtract
puts "dynamic dispatch: #{calc.send(operation, 10, 5)}"

# method and instance_method
puts "\n--- method and instance_method ---"
class Person2
  def greet(name)
    "Hello, #{name}!"
  end

  def self.create
    new
  end
end

method = Person2.instance_method(:greet)
puts "method owner: #{method.owner}"
puts "method arity: #{method.arity}"

person2 = Person2.new
bound_method = method.bind(person2)
puts "bound_method.call: #{bound_method.call("Alice")}"

class_method = Person2.method(:create)
puts "class_method owner: #{class_method.owner}"
puts "class_method.call: #{class_method.call.inspect}"

# define_singleton_method
puts "\n--- define_singleton_method ---"
class Person3
  attr_accessor :name
end

person3 = Person3.new
person3.name = "Alice"
person3.define_singleton_method(:greet) do
  "Hello, I'm #{name}!"
end
puts "person3.greet: #{person3.greet}"

class MyClass
  def self.define_class_method(name, &block)
    define_singleton_method(name, &block)
  end
end

MyClass.define_class_method(:hello) { "Hello!" }
puts "MyClass.hello: #{MyClass.hello}"

# define_method with closure
puts "\n--- define_method with Closure ---"
class Counter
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
puts "counter.count: #{counter.count}"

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
puts "double.multiply(5): #{double.multiply(5)}"
puts "triple.multiply(5): #{triple.multiply(5)}"

# attribute definition
puts "\n--- Attribute Definition ---"
class User
  %i[name email age].each do |attr|
    define_method(attr) { instance_variable_get("@#{attr}") }
    define_method("#{attr}=") { |value| instance_variable_set("@#{attr}", value) }
  end
end

user = User.new
user.name = "Alice"
user.email = "alice@example.com"
user.age = 30
puts "user.name: #{user.name}"
puts "user.email: #{user.email}"
puts "user.age: #{user.age}"

# command pattern
puts "\n--- Command Pattern ---"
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
      puts "  Unknown command: #{name}"
    end
  end
end

handler = CommandHandler.new
handler.register(:start) { |service| puts "  Starting #{service}" }
handler.register(:stop) { |service| puts "  Stopping #{service}" }

handler.execute(:start, "web_server")
handler.execute(:stop, "web_server")
handler.execute(:unknown)

# validation framework
puts "\n--- Validation Framework ---"
module Validator
  def validates(*fields, &block)
    fields.each do |field|
      define_method("validate_#{field}") do
        value = instance_variable_get("@#{field}")
        block.call(value) if block
      end
    end
  end
end

class User2
  extend Validator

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

user2 = User2.new("alice@example.com", 30)
puts "Valid user created"

begin
  user2.validate_email
  user2.email = "invalid"
  user2.validate_email
rescue RuntimeError => e
  puts "  Validation error: #{e.message}"
end

puts "\nSESSION47-OK"
