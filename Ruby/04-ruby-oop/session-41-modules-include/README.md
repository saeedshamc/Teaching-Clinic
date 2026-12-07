# جلسه ۴۱ — Modules و include

## اهداف یادگیری
- Module چیست و چه تفاوتی با Class دارد
- `include` برای mixin
- `extend` برای class methods
- Module functions
- Namespace با modules
- Module hooks: `included`, `extended`, `prepended`

## Module vs Class

```ruby
# module — مجموعه‌ای از methods بدون instantiation
module Greetings
  def hello
    puts "Hello!"
  end

  def goodbye
    puts "Goodbye!"
  end
end

# class — می‌تواند instantiate شود
class Person
  include Greetings  # mixin
end

person = Person.new
person.hello   # => Hello!
person.goodbye # => Goodbye!

# module نمی‌تواند new شود
# Greetings.new  # => NoMethodError
```

## include برای Mixin

```ruby
module Walkable
  def walk
    puts "Walking..."
  end
end

module Swimmable
  def swim
    puts "Swimming..."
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
# => Walking...
dog.swim
# => Swimming...

cat = Cat.new
cat.walk
# => Walking...
# cat.swim  # => NoMethodError
```

## extend برای Class Methods

```ruby
module ClassMethods
  def describe
    "I am #{self.class}"
  end
end

class Person
  extend ClassMethods  # class methods

  def describe_instance
    "I am an instance"
  end
end

puts Person.describe  # => I am Person

person = Person.new
puts person.describe_instance  # => I am an instance
# person.describe  # => NoMethodError (class method)
```

## Module Functions

```ruby
module MathUtils
  def self.square(x)
    x * x
  end

  def self.cube(x)
    x * x * x
  end
end

puts MathUtils.square(5)  # => 25
puts MathUtils.cube(3)    # => 27

# یا با module_function
module StringUtils
  def reverse(str)
    str.reverse
  end

  def upcase(str)
    str.upcase
  end

  module_function :reverse, :upcase
end

puts StringUtils.reverse("hello")  # => olleh
puts StringUtils.upcase("hello")   # => HELLO
```

## Namespace با Modules

```ruby
module MyApp
  module Models
    class User
      attr_accessor :name
    end
  end

  module Controllers
    class UsersController
      def index
        puts "Listing users"
      end
    end
  end
end

user = MyApp::Models::User.new
user.name = "Alice"

controller = MyApp::Controllers::UsersController.new
controller.index

# یا با require
# require_relative 'models/user'
# require_relative 'controllers/users_controller'
```

## Module Hooks

```ruby
module Hookable
  def self.included(base)
    puts "#{base} included #{self}"
    base.extend(ClassMethods)
  end

  module ClassMethods
    def class_method
      puts "Class method!"
    end
  end
end

class MyClass
  include Hookable
end

MyClass.class_method  # => Class method!

# extended hook
module Extended
  def self.extended(base)
    puts "#{base} extended #{self}"
  end
end

class MyClass2
  extend Extended
end

# prepended hook
module Prepended
  def self.prepended(base)
    puts "#{base} prepended #{self}"
  end
end

class MyClass3
  prepend Prepended
end
```

## Practical Patterns

### Concern Pattern

```ruby
module Taggable
  extend ActiveSupport::Concern

  included do
    has_many :tags
  end

  def tag_list
    tags.map(&:name).join(", ")
  end
end

class Post
  include Taggable
end
```

### Plugin System

```ruby
module Plugins
  def self.register(name, &block)
    @plugins ||= {}
    @plugins[name] = block
  end

  def self.get(name)
    @plugins[name]
  end
end

Plugins.register(:logger) { |msg| puts "LOG: #{msg}" }
Plugins.get(:logger).call("test")
```

## کد این جلسه

`code/main.rb` — دمو modules و include.
