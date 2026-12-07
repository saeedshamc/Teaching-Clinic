# جلسه ۴۲ — extend و prepend Demo
puts "=== extend و prepend ==="

# extend
puts "\n--- extend ---"
module Greetings
  def hello
    puts "  Hello from #{self}!"
  end
end

class Person
  extend Greetings
end

Person.hello

module Logging
  def log(msg)
    puts "  [#{Time.now.strftime('%H:%M:%S')}] #{msg}"
  end
end

obj = Object.new
obj.extend(Logging)
obj.log("test")

# prepend
puts "\n--- prepend ---"
module Speakable
  def speak
    puts "  Module speak"
    super if defined?(super)
  end
end

class Animal
  prepend Speakable

  def speak
    puts "  Animal speak"
  end
end

Animal.new.speak
puts "ancestors: #{Animal.ancestors.inspect}"

# include vs prepend
puts "\n--- include vs prepend ---"
module MyModule
  def hello
    puts "  Module hello"
    super if defined?(super)
  end
end

class MyClass
  include MyModule

  def hello
    puts "  Class hello"
  end
end

MyClass.new.hello

class MyClass2
  prepend MyModule

  def hello
    puts "  Class hello"
  end
end

MyClass2.new.hello

# practical use cases
puts "\n--- extend for Class Methods ---"
module ActiveRecordLike
  def find(id)
    puts "  Finding #{id}"
  end

  def all
    puts "  All records"
  end
end

class User
  extend ActiveRecordLike
end

User.find(1)
User.all

# prepend for method interception
puts "\n--- prepend for Method Interception ---"
module Logging2
  def process
    puts "  Before process"
    result = super
    puts "  After process"
    result
  end
end

class DataProcessor
  prepend Logging2

  def process
    puts "  Processing data"
    "result"
  end
end

DataProcessor.new.process

# prepend for decorator
puts "\n--- prepend for Decorator ---"
module Timing
  def execute
    start = Time.now
    result = super
    puts "  Took #{(Time.now - start).round(3)}s"
    result
  end
end

class Service
  prepend Timing

  def execute
    sleep(0.1)
    "done"
  end
end

Service.new.execute

# method lookup order
puts "\n--- Method Lookup Order ---"
module M1
  def method1; puts "  M1"; end
end

module M2
  def method2; puts "  M2"; end
end

class Base
  def base_method; puts "  Base"; end
end

class Child < Base
  prepend M1
  include M2

  def own_method; puts "  Child"; end
end

puts "ancestors: #{Child.ancestors.inspect}"

# prepend with multiple modules
puts "\n--- prepend with Multiple Modules ---"
module M3
  def hello
    puts "  M3"
    super if defined?(super)
  end
end

module M4
  def hello
    puts "  M4"
    super if defined?(super)
  end
end

class MyClass3
  prepend M3
  prepend M4

  def hello
    puts "  MyClass3"
  end
end

MyClass3.new.hello

# plugin system with prepend
puts "\n--- Plugin System with prepend ---"
module Plugin
  def self.included(base)
    base.extend(ClassMethods)
  end

  module ClassMethods
    def register_plugin(name)
      @plugins ||= {}
      @plugins[name] = true
      puts "  Registered plugin: #{name}"
    end
  end
end

class App
  include Plugin
end

App.register_plugin(:auth)
App.register_plugin(:logging)

# concern with prepend
puts "\n--- Concern with prepend ---"
module Cacheable
  def fetch(key)
    @cache ||= {}
    return @cache[key] if @cache.key?(key)
    @cache[key] = super
  end
end

class Repository
  prepend Cacheable

  def fetch(key)
    puts "  Fetching #{key} from DB"
    "data_#{key}"
  end
end

repo = Repository.new
puts "  #{repo.fetch(:user)}"
puts "  #{repo.fetch(:user)}"

puts "\nSESSION42-OK"
