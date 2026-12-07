# جلسه ۴۸ — Comparable و ==, <, >

## اهداف یادگیری
- Comparable module برای comparison operators
- `==`، `!=`، `<`، `<=`، `>`، `>=`
- `<=>` spaceship operator
- `eql?` و `hash` برای Hash keys
- Practical use cases برای sorting و comparison

## Comparable Module

```ruby
# include Comparable برای automatic comparison operators
class Temperature
  include Comparable

  attr_reader :celsius

  def initialize(celsius)
    @celsius = celsius
  end

  # spaceship operator — required for Comparable
  def <=>(other)
    celsius <=> other.celsius
  end
end

t1 = Temperature.new(20)
t2 = Temperature.new(30)
t3 = Temperature.new(25)

puts t1 == t2   # => false
puts t1 != t2   # => true
puts t1 < t2    # => true
puts t1 <= t2   # => true
puts t2 > t1    # => true
puts t2 >= t1   # => true
puts t1 <=> t2  # => -1

# sorting with Comparable
temperatures = [t2, t1, t3]
puts temperatures.sort.map(&:celsius).inspect  # => [20, 25, 30]
```

## == و !=

```ruby
class Person
  attr_reader :name, :age

  def initialize(name, age)
    @name = name
    @age = age
  end

  def ==(other)
    other.is_a?(Person) && @name == other.name && @age == other.age
  end

  # برای Hash keys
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

puts p1 == p2  # => true
puts p1 == p3  # => false
puts p1.eql?(p2)  # => true
puts p1.hash == p2.hash  # => true

# Hash with custom objects as keys
people = {}
people[p1] = "Developer"
people[p2] = "Manager"  # overwrites p1 (same hash)
puts people.size  # => 1
```

## <=> Spaceship Operator

```ruby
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

puts v1 < v2   # => true
puts v2 < v3   # => true
puts v1 == v1  # => true

versions = [v3, v1, v2]
puts versions.sort.map(&:to_s).inspect  # => ["1.0.0", "1.2.0", "2.0.0"]
```

## eql? و hash

```ruby
class Point
  attr_reader :x, :y

  def initialize(x, y)
    @x = x
    @y = y
  end

  def ==(other)
    other.is_a?(Point) && @x == other.x && @y == other.y
  end

  # eql? — stricter than == (برای Hash keys)
  def eql?(other)
    self == other
  end

  # hash — باید consistent با eql? باشد
  def hash
    [@x, @y].hash
  end
end

p1 = Point.new(1, 2)
p2 = Point.new(1, 2)
p3 = Point.new(3, 4)

puts p1 == p2   # => true
puts p1.eql?(p2)  # => true
puts p1.hash == p2.hash  # => true

# Set با custom objects
require 'set'
points = Set.new
points.add(p1)
points.add(p2)  # duplicate — not added
points.add(p3)
puts points.size  # => 2
```

## Comparable با Multiple Criteria

```ruby
class Product
  include Comparable

  attr_reader :name, :price, :rating

  def initialize(name, price, rating)
    @name = name
    @price = price
    @rating = rating
  end

  def <=>(other)
    # compare by price first, then rating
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

puts products.sort.map(&:name).inspect  # => ["B", "D", "A", "C"]
```

## Practical Patterns

### Range with Comparable

```ruby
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

# Range works with Comparable
range = t1..t2
puts range.cover?(Temperature.new(25))  # => true
puts range.cover?(Temperature.new(35))  # => false
```

### Sorting with Custom Logic

```ruby
class User
  include Comparable

  attr_reader :name, :age, :salary

  def initialize(name, age, salary)
    @name = name
    @age = age
    @salary = salary
  end

  def <=>(other)
    # sort by salary desc, then age asc
    result = other.salary <=> salary
    result == 0 ? age <=> other.age : result
  end
end

users = [
  User.new("Alice", 30, 100000),
  User.new("Bob", 25, 120000),
  User.new("Charlie", 35, 100000)
]

puts users.sort.map(&:name).inspect  # => ["Bob", "Alice", "Charlie"]
```

## کد این جلسه

`code/main.rb` — دمو Comparable و comparison operators.
