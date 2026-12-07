# جلسه ۵۰ — Operator Overloading

## اهداف یادگیری
- Operator methods در Ruby
- Arithmetic operators: `+`, `-`, `*`, `/`, `%`, `**`
- Comparison operators: `==`, `<`, `>`, `<=`, `>=`, `<=>`
- Unary operators: `+`, `-`, `!`, `~`
- Custom operators: `[]`, `[]=`, `<<`, `>>`
- Practical use cases برای DSL و domain objects

## Arithmetic Operators

```ruby
class Vector
  attr_reader :x, :y

  def initialize(x, y)
    @x = x
    @y = y
  end

  def +(other)
    Vector.new(@x + other.x, @y + other.y)
  end

  def -(other)
    Vector.new(@x - other.x, @y - other.y)
  end

  def *(scalar)
    Vector.new(@x * scalar, @y * scalar)
  end

  def /(scalar)
    Vector.new(@x / scalar, @y / scalar)
  end

  def ==(other)
    other.is_a?(Vector) && @x == other.x && @y == other.y
  end

  def to_s
    "(#{@x}, #{@y})"
  end
end

v1 = Vector.new(1, 2)
v2 = Vector.new(3, 4)

puts v1 + v2  # => (4, 6)
puts v1 - v2  # => (-2, -2)
puts v1 * 2   # => (2, 4)
puts v2 / 2   # => (1.5, 2.0)
puts v1 == Vector.new(1, 2)  # => true
```

## Comparison Operators

```ruby
class Money
  include Comparable

  attr_reader :amount, :currency

  def initialize(amount, currency = "USD")
    @amount = amount
    @currency = currency
  end

  def <=>(other)
    return nil unless other.is_a?(Money) && @currency == other.currency
    @amount <=> other.amount
  end

  def +(other)
    raise "Currency mismatch" unless @currency == other.currency
    Money.new(@amount + other.amount, @currency)
  end

  def -(other)
    raise "Currency mismatch" unless @currency == other.currency
    Money.new(@amount - other.amount, @currency)
  end

  def to_s
    "#{@currency} #{@amount}"
  end
end

m1 = Money.new(100, "USD")
m2 = Money.new(50, "USD")
m3 = Money.new(200, "USD")

puts m1 < m2   # => false
puts m2 < m1   # => true
puts m1 == Money.new(100, "USD")  # => true
puts m1 + m2   # => USD 150
puts m3 - m1   # => USD 100
```

## Unary Operators

```ruby
class Temperature
  attr_reader :celsius

  def initialize(celsius)
    @celsius = celsius
  end

  def -@
    Temperature.new(-@celsius)
  end

  def +@
    Temperature.new(@celsius)
  end

  def !
    @celsius == 0
  end

  def to_s
    "#{@celsius}°C"
  end
end

t = Temperature.new(25)
puts -t   # => -25°C
puts +t   # => 25°C
puts !t   # => false
```

## Custom Operators

```ruby
class Matrix
  attr_reader :data

  def initialize(data)
    @data = data
  end

  # [] operator
  def [](row, col)
    @data[row][col]
  end

  # []= operator
  def []=(row, col, value)
    @data[row][col] = value
  end

  # << operator
  def <<(row)
    @data << row
    self
  end

  # + operator
  def +(other)
    Matrix.new(@data.zip(other.data).map { |a, b| a.zip(b).map { |x, y| x + y } })
  end

  def to_s
    @data.map(&:inspect).join("\n")
  end
end

m1 = Matrix.new([[1, 2], [3, 4]])
m2 = Matrix.new([[5, 6], [7, 8]])

puts m1[0, 0]  # => 1
m1[0, 0] = 10
puts m1[0, 0]  # => 10
puts m1 + m2   # => [[6, 8], [10, 12]]
```

## String-like Operators

```ruby
class Name
  attr_reader :first, :last

  def initialize(first, last)
    @first = first
    @last = last
  end

  def +(other)
    Name.new(@first, other.last)
  end

  def *(times)
    Name.new(@first * times, @last * times)
  end

  def <=>(other)
    to_s <=> other.to_s
  end

  include Comparable

  def to_s
    "#{@first} #{@last}"
  end
end

n1 = Name.new("John", "Doe")
n2 = Name.new("Jane", "Smith")

puts n1 + n2  # => John Smith
puts n1 * 2   # => JohnJohn DoeDoe
puts n1 < n2  # => true (John < Jane)
```

## Range-like Operators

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
puts v1..v3    # => range
```

## Practical Patterns

### DSL with Operators

```ruby
class Query
  attr_reader :conditions

  def initialize
    @conditions = []
  end

  def ==(field, value)
    @conditions << {field: field, op: :==, value: value}
    self
  end

  def >(field, value)
    @conditions << {field: field, op: :>, value: value}
    self
  end

  def <(field, value)
    @conditions << {field: field, op: :<, value: value}
    self
  end

  def &(other)
    @conditions.concat(other.conditions)
    self
  end

  def |(other)
    # OR logic
    self
  end

  def to_s
    @conditions.map { |c| "#{c[:field]} #{c[:op]} #{c[:value]}" }.join(" AND ")
  end
end

query = Query.new
query.==(:name, "Alice")
query.>(:age, 25)
puts query.to_s  # => name == Alice AND age > 25
```

### Math Expression Parser

```ruby
class Number
  attr_reader :value

  def initialize(value)
    @value = value
  end

  def +(other)
    Number.new(@value + other.value)
  end

  def -(other)
    Number.new(@value - other.value)
  end

  def *(other)
    Number.new(@value * other.value)
  end

  def /(other)
    Number.new(@value / other.value)
  end

  def to_s
    @value.to_s
  end
end

# DSL: 2 + 3 * 4
expr = Number.new(2) + Number.new(3) * Number.new(4)
puts expr.to_s  # => 14 (with precedence)
```

## کد این جلسه

`code/main.rb` — دمو operator overloading.
