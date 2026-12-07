# جلسه ۴۸ — Comparable و ==, <, > Demo
puts "=== Comparable و ==, <, > ==="

# Comparable module
puts "\n--- Comparable Module ---"
class Temperature
  include Comparable

  attr_reader :celsius

  def initialize(celsius)
    @celsius = celsius
  end

  def <=>(other)
    celsius <=> other.celsius
  end
end

t1 = Temperature.new(20)
t2 = Temperature.new(30)
t3 = Temperature.new(25)

puts "t1 == t2: #{t1 == t2}"
puts "t1 != t2: #{t1 != t2}"
puts "t1 < t2: #{t1 < t2}"
puts "t1 <= t2: #{t1 <= t2}"
puts "t2 > t1: #{t2 > t1}"
puts "t2 >= t1: #{t2 >= t1}"
puts "t1 <=> t2: #{t1 <=> t2}"

temperatures = [t2, t1, t3]
puts "sorted: #{temperatures.sort.map(&:celsius).inspect}"

# == and !=
puts "\n--- == and != ---"
class Person
  attr_reader :name, :age

  def initialize(name, age)
    @name = name
    @age = age
  end

  def ==(other)
    other.is_a?(Person) && @name == other.name && @age == other.age
  end

  def eql?(other)
    self == other
  end

  def hash
    [@name, @age].hash
  end
end

p1 = Person.new("Alice", 30)
p2 = Person.new("Alice", 30)
p3 = Person.new("Bob", 25)

puts "p1 == p2: #{p1 == p2}"
puts "p1 == p3: #{p1 == p3}"
puts "p1.eql?(p2): #{p1.eql?(p2)}"
puts "p1.hash == p2.hash: #{p1.hash == p2.hash}"

people = {}
people[p1] = "Developer"
people[p2] = "Manager"
puts "people.size: #{people.size}"

# spaceship operator
puts "\n--- Spaceship Operator ---"
class Version
  include Comparable

  attr_reader :major, :minor, :patch

  def initialize(major, minor, patch)
    @major = major
    @minor = minor
    @patch = patch
  end

  def <=>(other)
    [major, minor, patch] <=> [other.major, other.minor, other.patch]
  end

  def to_s
    "#{major}.#{minor}.#{patch}"
  end
end

v1 = Version.new(1, 0, 0)
v2 = Version.new(1, 2, 0)
v3 = Version.new(2, 0, 0)

puts "v1 < v2: #{v1 < v2}"
puts "v2 < v3: #{v2 < v3}"
puts "v1 == v1: #{v1 == v1}"

versions = [v3, v1, v2]
puts "sorted versions: #{versions.sort.map(&:to_s).inspect}"

# eql? and hash
puts "\n--- eql? and hash ---"
class Point
  attr_reader :x, :y

  def initialize(x, y)
    @x = x
    @y = y
  end

  def ==(other)
    other.is_a?(Point) && @x == other.x && @y == other.y
  end

  def eql?(other)
    self == other
  end

  def hash
    [@x, @y].hash
  end
end

p1 = Point.new(1, 2)
p2 = Point.new(1, 2)
p3 = Point.new(3, 4)

puts "p1 == p2: #{p1 == p2}"
puts "p1.eql?(p2): #{p1.eql?(p2)}"
puts "p1.hash == p2.hash: #{p1.hash == p2.hash}"

require 'set'
points = Set.new
points.add(p1)
points.add(p2)
points.add(p3)
puts "points.size: #{points.size}"

# comparable with multiple criteria
puts "\n--- Multiple Criteria ---"
class Product
  include Comparable

  attr_reader :name, :price, :rating

  def initialize(name, price, rating)
    @name = name
    @price = price
    @rating = rating
  end

  def <=>(other)
    result = price <=> other.price
    result == 0 ? rating <=> other.rating : result
  end
end

products = [
  Product.new("A", 100, 4.5),
  Product.new("B", 50, 4.0),
  Product.new("C", 100, 4.8),
  Product.new("D", 75, 3.5)
]

puts "sorted products: #{products.sort.map(&:name).inspect}"

# range with Comparable
puts "\n--- Range with Comparable ---"
class Temperature2
  include Comparable
  attr_reader :celsius

  def initialize(celsius)
    @celsius = celsius
  end

  def <=>(other)
    celsius <=> other.celsius
  end
end

t1 = Temperature2.new(20)
t2 = Temperature2.new(30)
range = t1..t2
puts "range.cover?(25): #{range.cover?(Temperature2.new(25))}"
puts "range.cover?(35): #{range.cover?(Temperature2.new(35))}"

# sorting with custom logic
puts "\n--- Custom Sorting ---"
class User
  include Comparable

  attr_reader :name, :age, :salary

  def initialize(name, age, salary)
    @name = name
    @age = age
    @salary = salary
  end

  def <=>(other)
    result = other.salary <=> salary
    result == 0 ? age <=> other.age : result
  end
end

users = [
  User.new("Alice", 30, 100000),
  User.new("Bob", 25, 120000),
  User.new("Charlie", 35, 100000)
]

puts "sorted users: #{users.sort.map(&:name).inspect}"

puts "\nSESSION48-OK"
