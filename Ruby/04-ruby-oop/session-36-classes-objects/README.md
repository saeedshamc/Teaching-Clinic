# جلسه ۳۶ — Classes و Objects

## اهداف یادگیری
- Class در Ruby چیست
- Object creation با `new`
- Instance variables با `@`
- Instance methods
- `self` در contextهای مختلف
- Object identity و equality

## Class و Object

```ruby
# basic class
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
    puts "I'm #{@name}, #{@age} years old"
  end
end

alice = Person.new("Alice", 30)
alice.introduce  # => I'm Alice, 30 years old
puts alice.name  # => Alice
puts alice.age   # => 30
```

## Instance Variables

```ruby
# @variable — instance variable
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
puts c.count  # => 2

# instance variables are private by default
c.instance_variable_get(:@count)  # => 2
c.instance_variable_set(:@count, 10)
puts c.count  # => 10
```

## self در Class

```ruby
# self در class body = خود class
class MyClass
  puts self  # => MyClass
  puts self.class  # => Class
end

# self در instance method = instance
class Person
  def show_self
    puts self  # => #<Person:0x...>
    puts self.class  # => Person
  end
end

Person.new("Alice", 30).show_self

# self در class method = خود class
class Person
  def self.species
    puts self  # => Person
  end
end

Person.species
```

## Object Identity و Equality

```ruby
# object identity — هر object یک object_id دارد
a = Object.new
b = Object.new
puts a.object_id  # => 60
puts b.object_id  # => 80

# == برای value equality (قابل override)
# equal? برای identity equality
puts a.equal?(a)  # => true
puts a.equal?(b)  # => false

# custom ==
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

puts p1 == p2  # => true
puts p1 == p3  # => false
puts p1.eql?(p2)  # => false (بدون hash override)
```

## Class Variables (@@)

```ruby
# @@variable — class variable (shared across instances)
class Counter
  @@count = 0

  def initialize
    @@count += 1
  end

  def self.total
    @@count
  end

  def self.count
    @@count
  end
end

c1 = Counter.new
c2 = Counter.new
puts Counter.total  # => 2
```

## Constants در Class

```ruby
# constants در class
class Math
  PI = 3.14159
  E = 2.71828

  def self.circle_area(radius)
    PI * radius * radius
  end
end

puts Math::PI  # => 3.14159
puts Math.circle_area(5)  # => 78.53975
```

## Class Definition Variations

```ruby
# multiple classes in one file
class Dog
  def bark
    puts "Woof!"
  end
end

class Cat
  def meow
    puts "Meow!"
  end
end

# class with compact syntax
class Simple
  attr_reader :value
  def initialize(v); @value = v; end
end

# anonymous class
klass = Class.new do
  def hello
    puts "Hello from anonymous class!"
  end
end

obj = klass.new
obj.hello
```

## کد این جلسه

`code/main.rb` — دمو classes و objects.
