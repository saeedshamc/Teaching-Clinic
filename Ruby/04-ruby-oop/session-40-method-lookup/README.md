# جلسه ۴۰ — Method Lookup و Ancestors

## اهداف یادگیری
- Method lookup chain چیست
- `ancestors` برای دیدن lookup order
- `method` و `instance_method` برای introspection
- `respond_to?` برای check کردن method existence
- `send` و `public_send` برای dynamic dispatch
- Method visibility: public/private/protected

## Method Lookup Chain

```ruby
class A
  def hello
    puts "A#hello"
  end
end

class B < A
  def hello
    puts "B#hello"
    super
  end
end

class C < B
  def hello
    puts "C#hello"
    super
  end
end

C.new.hello
# => C#hello
#    B#hello
#    A#hello

puts C.ancestors.inspect
# => [C, B, A, Object, Kernel, BasicObject]

# lookup order: C → B → A → Object → Kernel → BasicObject
```

## ancestors و superclass

```ruby
class Animal; end
class Dog < Animal; end
class Puppy < Dog; end

puts Puppy.ancestors.inspect
# => [Puppy, Dog, Animal, Object, Kernel, BasicObject]

puts Puppy.superclass  # => Dog
puts Dog.superclass    # => Animal
puts Animal.superclass # => Object
puts Object.superclass # => BasicObject
puts BasicObject.superclass # => nil
```

## method و instance_method

```ruby
class Person
  def greet
    "Hello!"
  end

  def self.create
    new
  end
end

# method — برای instance methods
method = Person.instance_method(:greet)
puts method.owner  # => Person
puts method.arity  # => 0

# instance_method — برای class methods
class_method = Person.method(:create)
puts class_method.owner  # => Person
puts class_method.arity  # => 0

# bind به instance
person = Person.new
bound_method = method.bind(person)
puts bound_method.call  # => Hello!
```

## respond_to؟

```ruby
class Person
  def greet; "Hello!"; end
  def private_method; "secret"; end
  private :private_method
end

person = Person.new
puts person.respond_to?(:greet)          # => true
puts person.respond_to?(:private_method) # => false
puts person.respond_to?(:private_method, true) # => true (include private)
puts person.respond_to?(:nonexistent)    # => false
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
operation = :subtract
puts calc.send(operation, 10, 5)  # => 5
```

## Method Visibility

```ruby
class Visibility
  def public_method; "public"; end

  protected
  def protected_method; "protected"; end

  private
  def private_method; "private"; end
end

obj = Visibility.new

puts obj.public_method  # => public
# obj.protected_method  # => NoMethodError
# obj.private_method    # => NoMethodError

puts obj.respond_to?(:public_method)   # => true
puts obj.respond_to?(:protected_method) # => false
puts obj.respond_to?(:private_method)   # => false
puts obj.respond_to?(:protected_method, true) # => true
puts obj.respond_to?(:private_method, true)   # => true
```

## Practical Patterns

### Dynamic Method Dispatch

```ruby
class Command
  def execute(command_name, *args)
    method = "cmd_#{command_name}"
    if respond_to?(method, true)
      send(method, *args)
    else
      puts "Unknown command: #{command_name}"
    end
  end

  private

  def cmd_start
    puts "Starting..."
  end

  def cmd_stop
    puts "Stopping..."
  end

  def cmd_status
    puts "Running"
  end
end

cmd = Command.new
cmd.execute(:start)
cmd.execute(:status)
cmd.execute(:unknown)
```

### Method Introspection

```ruby
class Animal
  def speak; end
  def eat; end
  private
  def sleep; end
end

puts "Public methods:"
Animal.public_instance_methods(false).each { |m| puts "  #{m}" }

puts "Private methods:"
Animal.private_instance_methods(false).each { |m| puts "  #{m}" }

puts "All methods:"
Animal.instance_methods.each { |m| puts "  #{m}" }
```

## کد این جلسه

`code/main.rb` — دمو method lookup.
