# جلسه ۳۹ — Inheritance و super Demo
puts "=== Inheritance و super ==="

# basic inheritance
puts "\n--- Basic Inheritance ---"
class Animal
  def initialize(name)
    @name = name
  end

  def speak
    puts "  Some sound"
  end

  def name
    @name
  end
end

class Dog < Animal
  def speak
    puts "  Woof!"
  end
end

class Cat < Animal
  def speak
    puts "  Meow!"
  end
end

dog = Dog.new("Buddy")
cat = Cat.new("Whiskers")
dog.speak
cat.speak
puts "dog name: #{dog.name}"

# super
puts "\n--- super ---"
class Animal2
  def initialize(name)
    @name = name
    puts "  Animal2 initialized"
  end

  def speak
    puts "  Some sound"
  end
end

class Dog2 < Animal2
  def initialize(name, breed)
    super(name)
    @breed = breed
    puts "  Dog2 initialized"
  end

  def speak
    super
    puts "  Woof!"
  end
end

dog2 = Dog2.new("Buddy", "Labrador")
dog2.speak

# super with arguments
puts "\n--- super with Arguments ---"
class Parent
  def greet(name)
    puts "  Hello, #{name}!"
  end
end

class Child < Parent
  def greet(name)
    super(name.upcase)
    puts "  Welcome!"
  end
end

Child.new.greet("Alice")

# method overriding
puts "\n--- Method Overriding ---"
class Shape
  def area
    0
  end

  def describe
    "I am a shape"
  end
end

class Circle < Shape
  def initialize(radius)
    @radius = radius
  end

  def area
    Math::PI * @radius**2
  end

  def describe
    "I am a circle"
  end
end

class Rectangle < Shape
  def initialize(width, height)
    @width = width
    @height = height
  end

  def area
    @width * @height
  end
end

circle = Circle.new(5)
puts "circle area: #{circle.area.round(2)}"
puts "circle describe: #{circle.describe}"

rect = Rectangle.new(3, 4)
puts "rect area: #{rect.area}"

# is_a? and kind_of?
puts "\n--- is_a? and kind_of? ---"
class Animal3; end
class Dog3 < Animal3; end
class Cat3 < Animal3; end

dog3 = Dog3.new
puts "dog3.is_a?(Dog3): #{dog3.is_a?(Dog3)}"
puts "dog3.is_a?(Animal3): #{dog3.is_a?(Animal3)}"
puts "dog3.kind_of?(Animal3): #{dog3.kind_of?(Animal3)}"
puts "dog3.is_a?(Cat3): #{dog3.is_a?(Cat3)}"
puts "dog3.instance_of?(Dog3): #{dog3.instance_of?(Dog3)}"
puts "dog3.instance_of?(Animal3): #{dog3.instance_of?(Animal3)}"

# inheritance chain
puts "\n--- Inheritance Chain ---"
class Grandparent
  def method1; puts "  grandparent"; end
end

class Parent2 < Grandparent
  def method2; puts "  parent"; end
end

class Child2 < Parent2
  def method3; puts "  child"; end
end

child2 = Child2.new
child2.method1
child2.method2
child2.method3
puts "ancestors: #{Child2.ancestors.inspect}"

# abstract base class
puts "\n--- Abstract Base Class ---"
class Shape2
  def initialize
    raise "Cannot instantiate abstract class" if self.class == Shape2
  end

  def area
    raise NotImplementedError, "Subclasses must implement area"
  end
end

class Circle2 < Shape2
  def initialize(radius)
    super()
    @radius = radius
  end

  def area
    Math::PI * @radius**2
  end
end

begin
  Shape2.new
rescue RuntimeError => e
  puts "  Error: #{e.message}"
end

circle2 = Circle2.new(5)
puts "circle2 area: #{circle2.area.round(2)}"

# template method pattern
puts "\n--- Template Method Pattern ---"
class DataProcessor
  def process
    data = extract
    transformed = transform(data)
    load(transformed)
  end

  private

  def extract
    raise NotImplementedError
  end

  def transform(data)
    raise NotImplementedError
  end

  def load(data)
    raise NotImplementedError
  end
end

class CSVProcessor < DataProcessor
  private

  def extract
    puts "  extracting CSV"
    [1, 2, 3]
  end

  def transform(data)
    puts "  transforming"
    data.map { |x| x * 2 }
  end

  def load(data)
    puts "  loading: #{data.inspect}"
  end
end

CSVProcessor.new.process

puts "\nSESSION39-OK"
