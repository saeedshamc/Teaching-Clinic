# جلسه ۴۵ — Class methods vs instance methods Demo
puts "=== Class methods vs instance methods ==="

# instance vs class methods
puts "\n--- Instance vs Class Methods ---"
class Person
  def greet
    "Hello, I'm #{self.name}"
  end

  def self.species
    "Human"
  end

  attr_accessor :name
end

person = Person.new
person.name = "Alice"
puts "person.greet: #{person.greet}"
puts "Person.species: #{Person.species}"

begin
  person.species
rescue NoMethodError => e
  puts "  person.species: #{e.message}"
end

# defining class methods
puts "\n--- Defining Class Methods ---"
class Person2
  def self.create(name)
    new(name)
  end

  def Person2.species
    "Human"
  end

  class << self
    def version
      "1.0"
    end

    def default_name
      "Anonymous"
    end
  end

  attr_accessor :name

  def initialize(name)
    @name = name
  end
end

puts "Person2.create: #{Person2.create("Bob").name}"
puts "Person2.species: #{Person2.species}"
puts "Person2.version: #{Person2.version}"
puts "Person2.default_name: #{Person2.default_name}"

# class instance variables
puts "\n--- Class Instance Variables ---"
class Counter
  @count = 0

  def self.increment
    @count += 1
  end

  def self.count
    @count
  end

  def initialize
    @instance_count = 0
  end
end

Counter.increment
Counter.increment
puts "Counter.count: #{Counter.count}"

# factory methods
puts "\n--- Factory Methods ---"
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
  attr_reader :name
  def initialize(name); @name = name; end
end

class Cat < Animal
  attr_reader :name
  def initialize(name); @name = name; end
end

class Bird < Animal
  attr_reader :name
  def initialize(name); @name = name; end
end

dog = Animal.create(:dog, "Buddy")
cat = Animal.create(:cat, "Whiskers")
puts "dog.class: #{dog.class}"
puts "cat.class: #{cat.class}"

# utility methods
puts "\n--- Utility Methods ---"
class StringUtils
  def self.to_snake_case(str)
    str.gsub(/([A-Z])/, '_\1').downcase
  end

  def self.to_camel_case(str)
    str.split('_').map(&:capitalize).join
  end
end

puts "to_snake_case: #{StringUtils.to_snake_case("HelloWorld")}"
puts "to_camel_case: #{StringUtils.to_camel_case("hello_world")}"

# when to use class methods
puts "\n--- When to Use Class Methods ---"
class User
  def self.create(attrs)
    new(attrs[:name], attrs[:email])
  end

  def self.count
    @count ||= 0
    @count += 1
  end

  attr_accessor :name

  def initialize(name, email)
    @name = name
    @email = email
  end

  def update_name(name)
    @name = name
  end
end

user = User.create({name: "Alice", email: "alice@example.com"})
puts "user.name: #{user.name}"
User.count
User.count
puts "User.count: #{User.count}"

# class << self
puts "\n--- class << self ---"
class Config
  class << self
    attr_accessor :debug, :timeout

    def load(file)
      puts "  Loading #{file}"
    end
  end
end

Config.debug = true
Config.timeout = 30
puts "debug: #{Config.debug}"
puts "timeout: #{Config.timeout}"
Config.load("config.yml")

# inheritance and class methods
puts "\n--- Inheritance and Class Methods ---"
class Animal2
  def self.species
    "Animal"
  end
end

class Dog2 < Animal2
  def self.species
    "Dog"
  end
end

class Puppy < Dog2
end

puts "Animal2.species: #{Animal2.species}"
puts "Dog2.species: #{Dog2.species}"
puts "Puppy.species: #{Puppy.species}"

# singleton with class methods
puts "\n--- Singleton with Class Methods ---"
class Config2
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

Config2.instance[:debug] = true
puts "Config2.instance[:debug]: #{Config2.instance[:debug]}"

# registry pattern
puts "\n--- Registry Pattern ---"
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

class AuthPlugin; end
class CachePlugin; end

Plugin.register(:auth, AuthPlugin)
Plugin.register(:cache, CachePlugin)

puts "Plugin.get(:auth): #{Plugin.get(:auth)}"
puts "Plugin.all.keys: #{Plugin.all.keys.inspect}"

puts "\nSESSION45-OK"
