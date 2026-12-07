# جلسه ۳۹ — Inheritance و super

## اهداف یادگیری
- Inheritance با `<`
- `super` برای call parent method
- Method overriding
- `super` با و بدون parentheses
- Abstract base classes
- Multiple levels of inheritance

## Basic Inheritance

```ruby
class Animal
  def initialize(name)
    @name = name
  end

  def speak
    puts "Some sound"
  end

  def name
    @name
  end
end

class Dog < Animal
  def speak
    puts "Woof!"
  end
end

class Cat < Animal
  def speak
    puts "Meow!"
  end
end

dog = Dog.new("Buddy")
cat = Cat.new("Whiskers")

dog.speak  # => Woof!
cat.speak  # => Meow!
puts dog.name  # => Buddy (inherited)
```

## super

```ruby
class Animal
  def initialize(name)
    @name = name
    puts "Animal initialized"
  end

  def speak
    puts "Some sound"
  end
end

class Dog < Animal
  def initialize(name, breed)
    super(name)  # call parent initialize
    @breed = breed
    puts "Dog initialized"
  end

  def speak
    super  # call parent speak
    puts "Woof!"
  end
end

dog = Dog.new("Buddy", "Labrador")
# => Animal initialized
#    Dog initialized

dog.speak
# => Some sound
#    Woof!
```

## super با Arguments

```ruby
class Parent
  def greet(name)
    puts "Hello, #{name}!"
  end
end

class Child < Parent
  def greet(name)
    super(name.upcase)  # call parent with modified arg
    puts "Welcome!"
  end
end

Child.new.greet("Alice")
# => Hello, ALICE!
#    Welcome!

# super بدون parentheses — pass all args
class Child2 < Parent
  def greet(name)
    super  # pass name as-is
    puts "Welcome!"
  end
end
```

## Method Overriding

```ruby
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
puts circle.area     # => 78.5398...
puts circle.describe # => I am a circle
```

## is_a? و kind_of?

```ruby
class Animal; end
class Dog < Animal; end
class Cat < Animal; end

dog = Dog.new
puts dog.is_a?(Dog)     # => true
puts dog.is_a?(Animal)  # => true (inheritance)
puts dog.kind_of?(Animal) # => true
puts dog.is_a?(Cat)     # => false

# instance_of? — exact class match
puts dog.instance_of?(Dog)     # => true
puts dog.instance_of?(Animal)  # => false
```

## Inheritance Chain

```ruby
class Grandparent
  def method1; puts "grandparent"; end
end

class Parent < Grandparent
  def method2; puts "parent"; end
end

class Child < Parent
  def method3; puts "child"; end
end

child = Child.new
child.method1  # => grandparent
child.method2  # => parent
child.method3  # => child
puts Child.ancestors.inspect
# => [Child, Parent, Grandparent, Object, Kernel, BasicObject]
```

## Abstract Base Class

```ruby
class Shape
  def initialize
    raise "Cannot instantiate abstract class" if self.class == Shape
  end

  def area
    raise NotImplementedError, "Subclasses must implement area"
  end

  def perimeter
    raise NotImplementedError, "Subclasses must implement perimeter"
  end
end

class Circle < Shape
  def initialize(radius)
    super()
    @radius = radius
  end

  def area
    Math::PI * @radius**2
  end

  def perimeter
    2 * Math::PI * @radius
  end
end

# Shape.new  # => RuntimeError
```

## Practical Patterns

### Template Method Pattern

```ruby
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
    # read CSV
  end

  def transform(data)
    # transform data
  end

  def load(data)
    # load to database
  end
end
```

## کد این جلسه

`code/main.rb` — دمو inheritance و super.
