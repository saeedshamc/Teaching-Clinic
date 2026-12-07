# جلسه ۵۵ — OOP Review Demo
puts "=== OOP Review ==="

# classes and objects
puts "\n--- Classes and Objects ---"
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

person = Person.new("Alice", 30)
puts "person.greet: #{person.greet}"

# attr_accessor
puts "\n--- attr_accessor ---"
class User
  attr_reader :id
  attr_accessor :name
  attr_writer :password

  def initialize(name, password)
    @id = "U#{rand(1000)}"
    @name = name
    @password = password
  end
end

user = User.new("Alice", "secret")
puts "user.id: #{user.id}"
puts "user.name: #{user.name}"
user.name = "Bob"
puts "user.name after set: #{user.name}"

# inheritance and super
puts "\n--- Inheritance and super ---"
class Animal
  def speak; "Some sound"; end
end

class Dog < Animal
  def speak
    super + " Woof!"
  end
end

puts "Dog speak: #{Dog.new.speak}"

# modules and mixins
puts "\n--- Modules and Mixins ---"
module Loggable
  def log(msg); puts "  [LOG] #{msg}"; end
end

class Service
  include Loggable

  def process
    log "Processing..."
    "result"
  end
end

puts "Service process: #{Service.new.process}"

# extend and prepend
puts "\n--- extend and prepend ---"
module ClassMethods
  def describe; "I am #{self.class}"; end
end

class Person2
  extend ClassMethods
end

puts "Person2.describe: #{Person2.describe}"

module Timing
  def process
    start = Time.now
    result = super
    puts "  Took #{(Time.now - start).round(4)}s"
    result
  end
end

class Service2
  prepend Timing

  def process
    sleep(0.01)
    "done"
  end
end

puts "Service2 process: #{Service2.new.process}"

# method_missing
puts "\n--- method_missing ---"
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

dyn = Dynamic.new
dyn.instance_variable_set(:@name, "Alice")
puts "dyn.get_name: #{dyn.get_name}"
puts "dyn.respond_to?(:get_name): #{dyn.respond_to?(:get_name)}"

# define_method
puts "\n--- define_method ---"
class Product
  %i[name price].each do |attr|
    define_method(attr) { instance_variable_get("@#{attr}") }
    define_method("#{attr}=") { |v| instance_variable_set("@#{attr}", v) }
  end
end

product = Product.new
product.name = "Book"
product.price = 100
puts "product.name: #{product.name}"
puts "product.price: #{product.price}"

# Comparable
puts "\n--- Comparable ---"
class Temperature
  include Comparable
  attr_reader :celsius

  def initialize(c); @celsius = c; end
  def <=>(other); celsius <=> other.celsius; end
end

t1 = Temperature.new(20)
t2 = Temperature.new(30)
puts "t1 < t2: #{t1 < t2}"
puts "sorted: #{[t2, t1].sort.map(&:celsius).inspect}"

# Enumerable implementation
puts "\n--- Enumerable Implementation ---"
class MyCollection
  include Enumerable
  def initialize(items); @items = items; end
  def each(&block); @items.each(&block); end
end

collection = MyCollection.new([1, 2, 3, 4, 5])
puts "collection.map: #{collection.map { |x| x * 2 }.inspect}"
puts "collection.select: #{collection.select(&:even?).inspect}"

# operator overloading
puts "\n--- Operator Overloading ---"
class Vector
  attr_reader :x, :y
  def initialize(x, y); @x = x; @y = y; end
  def +(other); Vector.new(@x + other.x, @y + other.y); end
  def ==(other); other.is_a?(Vector) && @x == other.x && @y == other.y; end
  def to_s; "(#{@x}, #{@y})"; end
end

v1 = Vector.new(1, 2)
v2 = Vector.new(3, 4)
puts "v1 + v2: #{v1 + v2}"
puts "v1 == Vector.new(1, 2): #{v1 == Vector.new(1, 2)}"

# singleton pattern
puts "\n--- Singleton Pattern ---"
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

  def [](key); @settings[key]; end
  def []=(key, value); @settings[key] = value; end
end

Config.instance[:debug] = true
puts "Config.instance[:debug]: #{Config.instance[:debug]}"

# factory and builder
puts "\n--- Factory and Builder ---"
class AnimalFactory
  def self.create(type)
    case type
    when :dog then Dog.new
    when :cat then Cat.new
    end
  end
end

class Dog; def speak; "Woof"; end; end
class Cat; def speak; "Meow"; end; end

puts "AnimalFactory.create(:dog).speak: #{AnimalFactory.create(:dog).speak}"

class UserBuilder
  def name(value); @name = value; self; end
  def email(value); @email = value; self; end
  def build
    {name: @name, email: @email}
  end
end

user = UserBuilder.new.name("Alice").email("alice@example.com").build
puts "user: #{user.inspect}"

# decorator and adapter
puts "\n--- Decorator and Adapter ---"
class LoggingDecorator
  def initialize(service); @service = service; end

  def process(data)
    puts "  Processing #{data}"
    @service.process(data)
  end
end

class Service3
  def process(data); "Result: #{data}"; end
end

service = LoggingDecorator.new(Service3.new)
puts "  #{service.process("test")}"

class UserAdapter
  def initialize(legacy); @legacy = legacy; end
  def name; "#{@legacy[:first]} #{@legacy[:last]}"; end
end

legacy_user = {first: "John", last: "Doe"}
adapter = UserAdapter.new(legacy_user)
puts "adapter.name: #{adapter.name}"

# SOLID principles
puts "\n--- SOLID Principles ---"
puts "  Single Responsibility: one class, one job"
puts "  Open/Closed: open for extension, closed for modification"
puts "  Liskov Substitution: subclass must be usable as parent"
puts "  Interface Segregation: smallest interface"
puts "  Dependency Inversion: depend on abstractions"

# anti-patterns
puts "\n--- Anti-patterns ---"
puts "  God Object: class that knows everything"
puts "  Feature Envy: method interested in another object"
puts "  Inappropriate Intimacy: classes reaching into each other"
puts "  Primitive Obsession: using primitives instead of objects"
puts "  Shotgun Surgery: small change requires many changes"

puts "\nSESSION55-OK"
