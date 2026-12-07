# جلسه ۴۰ — Method Lookup Demo
puts "=== Method Lookup ==="

# method lookup chain
puts "\n--- Method Lookup Chain ---"
class A
  def hello
    puts "  A#hello"
  end
end

class B < A
  def hello
    puts "  B#hello"
    super
  end
end

class C < B
  def hello
    puts "  C#hello"
    super
  end
end

C.new.hello
puts "ancestors: #{C.ancestors.inspect}"

# ancestors and superclass
puts "\n--- Ancestors and Superclass ---"
class Animal; end
class Dog < Animal; end
class Puppy < Dog; end

puts "Puppy ancestors: #{Puppy.ancestors.inspect}"
puts "Puppy.superclass: #{Puppy.superclass}"
puts "Dog.superclass: #{Dog.superclass}"
puts "Animal.superclass: #{Animal.superclass}"
puts "Object.superclass: #{Object.superclass}"
puts "BasicObject.superclass: #{BasicObject.superclass.inspect}"

# method and instance_method
puts "\n--- method and instance_method ---"
class Person
  def greet
    "Hello!"
  end

  def self.create
    new
  end
end

method = Person.instance_method(:greet)
puts "method owner: #{method.owner}"
puts "method arity: #{method.arity}"

class_method = Person.method(:create)
puts "class_method owner: #{class_method.owner}"

person = Person.new
bound_method = method.bind(person)
puts "bound_method.call: #{bound_method.call}"

# respond_to?
puts "\n--- respond_to? ---"
class Person2
  def greet; "Hello!"; end
  def private_method; "secret"; end
  private :private_method
end

person2 = Person2.new
puts "respond_to?(:greet): #{person2.respond_to?(:greet)}"
puts "respond_to?(:private_method): #{person2.respond_to?(:private_method)}"
puts "respond_to?(:private_method, true): #{person2.respond_to?(:private_method, true)}"
puts "respond_to?(:nonexistent): #{person2.respond_to?(:nonexistent)}"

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

# method visibility
puts "\n--- Method Visibility ---"
class Visibility
  def public_method; "public"; end

  protected
  def protected_method; "protected"; end

  private
  def private_method; "private"; end
end

obj = Visibility.new
puts "public_method: #{obj.public_method}"
puts "respond_to?(:public_method): #{obj.respond_to?(:public_method)}"
puts "respond_to?(:protected_method): #{obj.respond_to?(:protected_method)}"
puts "respond_to?(:private_method): #{obj.respond_to?(:private_method)}"
puts "respond_to?(:protected_method, true): #{obj.respond_to?(:protected_method, true)}"
puts "respond_to?(:private_method, true): #{obj.respond_to?(:private_method, true)}"

# dynamic method dispatch
puts "\n--- Dynamic Method Dispatch ---"
class Command
  def execute(command_name, *args)
    method = "cmd_#{command_name}"
    if respond_to?(method, true)
      send(method, *args)
    else
      puts "  Unknown command: #{command_name}"
    end
  end

  private

  def cmd_start
    puts "  Starting..."
  end

  def cmd_stop
    puts "  Stopping..."
  end

  def cmd_status
    puts "  Running"
  end
end

cmd = Command.new
cmd.execute(:start)
cmd.execute(:status)
cmd.execute(:unknown)

# method introspection
puts "\n--- Method Introspection ---"
class Animal2
  def speak; end
  def eat; end
  private
  def sleep; end
end

puts "Public methods:"
Animal2.public_instance_methods(false).each { |m| puts "  #{m}" }

puts "Private methods:"
Animal2.private_instance_methods(false).each { |m| puts "  #{m}" }

puts "All methods (first 5):"
Animal2.instance_methods.first(5).each { |m| puts "  #{m}" }

puts "\nSESSION40-OK"
