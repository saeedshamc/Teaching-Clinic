# جلسه ۴۲ — extend و prepend

## اهداف یادگیری
- `extend` برای adding class methods از module
- `prepend` برای insert کردن module قبل از class در lookup chain
- تفاوت `include` و `prepend`
- Practical use cases برای هر کدام
- Method lookup order با prepend

## extend

```ruby
# extend — module methods به title object اضافه می‌شوند
module Greetings
  def hello
    puts "Hello from #{self}!"
  end
end

class Person
  extend Greetings  # class methods
end

Person.hello  # => Hello from Person!

# یا برای instance
person = Person.new
# person.hello  # => NoMethodError (extend adds to class, not instance)

# extend برای object
module Logging
  def log(msg)
    puts "[#{Time.now}] #{msg}"
  end
end

obj = Object.new
obj.extend(Logging)
obj.log("test")  # => [2024-...] test
```

## prepend

```ruby
# prepend — module methods قبل از class methods در lookup chain
module Speakable
  def speak
    puts "Module speak"
    super  # call class method
  end
end

class Animal
  prepend Speakable  # module قبل از class

  def speak
    puts "Animal speak"
  end
end

Animal.new.speak
# => Module speak
#    Animal speak

# lookup order: Speakable → Animal → Object → ...
puts Animal.ancestors.inspect
# => [Speakable, Animal, Object, Kernel, BasicObject]
```

## include vs prepend

```ruby
module MyModule
  def hello
    puts "Module hello"
    super if defined?(super)
  end
end

class MyClass
  include MyModule  # module بعد از class

  def hello
    puts "Class hello"
  end
end

MyClass.new.hello
# => Module hello (چون include module را بعد از class می‌گذارد
#    ولی module hello را 먼저 پیدا می‌کند چون super را صدا می‌زند)
#    Class hello

# با prepend
class MyClass2
  prepend MyModule  # module قبل از class

  def hello
    puts "Class hello"
  end
end

MyClass2.new.hello
# => Module hello
#    Class hello
```

## Practical Use Cases

### extend برای Class Methods

```ruby
module ActiveRecordLike
  def find(id)
    puts "Finding #{id}"
  end

  def all
    puts "All records"
  end
end

class User
  extend ActiveRecordLike
end

User.find(1)  # => Finding 1
User.all      # => All records
```

### prepend برای Method Interception

```ruby
module Logging
  def process
    puts "Before process"
    result = super
    puts "After process"
    result
  end
end

class DataProcessor
  prepend Logging

  def process
    puts "Processing data"
    "result"
  end
end

DataProcessor.new.process
# => Before process
#    Processing data
#    After process
#    result
```

### prepend برای Decorator

```ruby
module Timing
  def execute
    start = Time.now
    result = super
    puts "Took #{Time.now - start}s"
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
```

## Method Lookup Order

```ruby
module M1
  def method1; puts "M1"; end
end

module M2
  def method2; puts "M2"; end
end

class Base
  def base_method; puts "Base"; end
end

class Child < Base
  prepend M1
  include M2

  def own_method; puts "Child"; end
end

puts Child.ancestors.inspect
# => [M1, Child, M2, Base, Object, Kernel, BasicObject]

# lookup order:
# M1 (prepend) → Child → M2 (include) → Base → ...
```

## prepend با Multiple Modules

```ruby
module M1
  def hello
    puts "M1"
    super if defined?(super)
  end
end

module M2
  def hello
    puts "M2"
    super if defined?(super)
  end
end

class MyClass
  prepend M1
  prepend M2

  def hello
    puts "MyClass"
  end
end

MyClass.new.hello
# => M2 (آخرین prepend اول اجرا می‌شود)
#    M1
#    MyClass
```

## Practical Patterns

### Plugin System با prepend

```ruby
module Plugin
  def self.included(base)
    base.extend(ClassMethods)
  end

  module ClassMethods
    def register_plugin(name)
      @plugins ||= {}
      @plugins[name] = true
    end
  end
end

class App
  include Plugin
end

App.register_plugin(:auth)
App.register_plugin(:logging)
```

### Concern با prepend

```ruby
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
    puts "Fetching #{key} from DB"
    "data_#{key}"
  end
end

repo = Repository.new
puts repo.fetch(:user)  # => Fetching user from DB
puts repo.fetch(:user)  # => data_user (cached)
```

## کد این جلسه

`code/main.rb` — دمو extend و prepend.
