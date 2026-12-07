# جلسه ۴۱ — Modules و include Demo
puts "=== Modules و include ==="

# module vs class
puts "\n--- Module vs Class ---"
module Greetings
  def hello
    puts "  Hello!"
  end

  def goodbye
    puts "  Goodbye!"
  end
end

class Person
  include Greetings
end

person = Person.new
person.hello
person.goodbye

begin
  Greetings.new
rescue NoMethodError => e
  puts "  Cannot instantiate module: #{e.message}"
end

# include for mixin
puts "\n--- include for Mixin ---"
module Walkable
  def walk
    puts "  Walking..."
  end
end

module Swimmable
  def swim
    puts "  Swimming..."
  end
end

class Dog
  include Walkable
  include Swimmable
end

class Cat
  include Walkable
end

dog = Dog.new
dog.walk
dog.swim

cat = Cat.new
cat.walk
begin
  cat.swim
rescue NoMethodError => e
  puts "  Cat cannot swim: #{e.message}"
end

# extend for class methods
puts "\n--- extend for Class Methods ---"
module ClassMethods
  def describe
    "I am #{self.class}"
  end
end

class Person2
  extend ClassMethods

  def describe_instance
    "I am an instance"
  end
end

puts Person2.describe
person2 = Person2.new
puts person2.describe_instance

# module functions
puts "\n--- Module Functions ---"
module MathUtils
  def self.square(x)
    x * x
  end

  def self.cube(x)
    x * x * x
  end
end

puts "square(5): #{MathUtils.square(5)}"
puts "cube(3): #{MathUtils.cube(3)}"

module StringUtils
  def reverse(str)
    str.reverse
  end

  def upcase(str)
    str.upcase
  end

  module_function :reverse, :upcase
end

puts "reverse: #{StringUtils.reverse("hello")}"
puts "upcase: #{StringUtils.upcase("hello")}"

# namespace with modules
puts "\n--- Namespace with Modules ---"
module MyApp
  module Models
    class User
      attr_accessor :name
    end
  end

  module Controllers
    class UsersController
      def index
        puts "  Listing users"
      end
    end
  end
end

user = MyApp::Models::User.new
user.name = "Alice"
puts "user name: #{user.name}"

controller = MyApp::Controllers::UsersController.new
controller.index

# module hooks
puts "\n--- Module Hooks ---"
module Hookable
  def self.included(base)
    puts "  #{base} included #{self}"
    base.extend(ClassMethods)
  end

  module ClassMethods
    def class_method
      puts "  Class method!"
    end
  end
end

class MyClass
  include Hookable
end

MyClass.class_method

module Extended
  def self.extended(base)
    puts "  #{base} extended #{self}"
  end
end

class MyClass2
  extend Extended
end

module Prepended
  def self.prepended(base)
    puts "  #{base} prepended #{self}"
  end
end

class MyClass3
  prepend Prepended
end

# concern pattern
puts "\n--- Concern Pattern ---"
module Taggable
  def tag_list
    @tags ? @tags.join(", ") : "No tags"
  end

  def add_tag(tag)
    @tags ||= []
    @tags << tag
  end
end

class Post
  include Taggable
end

post = Post.new
post.add_tag("ruby")
post.add_tag("programming")
puts "post tags: #{post.tag_list}"

# plugin system
puts "\n--- Plugin System ---"
module Plugins
  def self.register(name, &block)
    @plugins ||= {}
    @plugins[name] = block
  end

  def self.get(name)
    @plugins[name]
  end
end

Plugins.register(:logger) { |msg| puts "  LOG: #{msg}" }
Plugins.get(:logger).call("test message")

puts "\nSESSION41-OK"
