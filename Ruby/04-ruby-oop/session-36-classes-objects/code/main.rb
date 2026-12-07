# جلسه ۳۶ — Classes و Objects Demo
puts "=== Classes و Objects ==="

# basic class
puts "\n--- Basic Class ---"
class Person
  def initialize(name, age)
    @name = name
    @age = age
  end

  def name
    @name
  end

  def age
    @age
  end

  def introduce
    puts "  I'm #{@name}, #{@age} years old"
  end
end

alice = Person.new("Alice", 30)
alice.introduce
puts "name: #{alice.name}"
puts "age: #{alice.age}"

# instance variables
puts "\n--- Instance Variables ---"
class Counter
  def initialize
    @count = 0
  end

  def increment
    @count += 1
  end

  def count
    @count
  end
end

c = Counter.new
c.increment
c.increment
puts "count: #{c.count}"
puts "instance_variable_get: #{c.instance_variable_get(:@count)}"
c.instance_variable_set(:@count, 10)
puts "after set: #{c.count}"

# self in class
puts "\n--- self in Class ---"
class MyClass
  puts "  self in class body: #{self}"
  puts "  self.class: #{self.class}"
end

class Person2
  def show_self
    puts "  self in instance method: #{self}"
    puts "  self.class: #{self.class}"
  end
end

Person2.new.show_self

class Person3
  def self.species
    puts "  self in class method: #{self}"
  end
end

Person3.species

# object identity and equality
puts "\n--- Object Identity ---"
a = Object.new
b = Object.new
puts "object_id a: #{a.object_id}"
puts "object_id b: #{b.object_id}"
puts "a.equal?(a): #{a.equal?(a)}"
puts "a.equal?(b): #{a.equal?(b)}"

# custom ==
puts "\n--- Custom == ---"
class Point
  attr_reader :x, :y

  def initialize(x, y)
    @x = x
    @y = y
  end

  def ==(other)
    other.is_a?(Point) && @x == other.x && @y == other.y
  end
end

p1 = Point.new(1, 2)
p2 = Point.new(1, 2)
p3 = Point.new(3, 4)
puts "p1 == p2: #{p1 == p2}"
puts "p1 == p3: #{p1 == p3}"

# class variables
puts "\n--- Class Variables ---"
class Counter2
  @@count = 0

  def initialize
    @@count += 1
  end

  def self.total
    @@count
  end
end

c1 = Counter2.new
c2 = Counter2.new
puts "Counter2.total: #{Counter2.total}"

# constants in class
puts "\n--- Constants in Class ---"
class Math2
  PI = 3.14159
  E = 2.71828

  def self.circle_area(radius)
    PI * radius * radius
  end
end

puts "Math2::PI: #{Math2::PI}"
puts "circle_area(5): #{Math2.circle_area(5)}"

# class definition variations
puts "\n--- Class Variations ---"
class Dog
  def bark
    puts "  Woof!"
  end
end

class Cat
  def meow
    puts "  Meow!"
  end
end

Dog.new.bark
Cat.new.meow

klass = Class.new do
  def hello
    puts "  Hello from anonymous class!"
  end
end

klass.new.hello

puts "\nSESSION36-OK"
