# جلسه ۵۰ — Operator Overloading Demo
puts "=== Operator Overloading ==="

# arithmetic operators
puts "\n--- Arithmetic Operators ---"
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
    Vector.new(@x / scalar.to_f, @y / scalar.to_f)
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
puts "v1 + v2: #{v1 + v2}"
puts "v1 - v2: #{v1 - v2}"
puts "v1 * 2: #{v1 * 2}"
puts "v2 / 2: #{v2 / 2}"
puts "v1 == Vector.new(1, 2): #{v1 == Vector.new(1, 2)}"

# comparison operators
puts "\n--- Comparison Operators ---"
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
puts "m1 < m2: #{m1 < m2}"
puts "m2 < m1: #{m2 < m1}"
puts "m1 == Money.new(100, 'USD'): #{m1 == Money.new(100, "USD")}"
puts "m1 + m2: #{m1 + m2}"
puts "m3 - m1: #{m3 - m1}"

# unary operators
puts "\n--- Unary Operators ---"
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
puts "-t: #{-t}"
puts "+t: #{+t}"
puts "!t: #{!t}"

# custom operators
puts "\n--- Custom Operators ---"
class Matrix
  attr_reader :data

  def initialize(data)
    @data = data
  end

  def [](row, col)
    @data[row][col]
  end

  def []=(row, col, value)
    @data[row][col] = value
  end

  def <<(row)
    @data << row
    self
  end

  def +(other)
    Matrix.new(@data.zip(other.data).map { |a, b| a.zip(b).map { |x, y| x + y } })
  end

  def to_s
    @data.map(&:inspect).join("\n")
  end
end

m1 = Matrix.new([[1, 2], [3, 4]])
m2 = Matrix.new([[5, 6], [7, 8]])
puts "m1[0, 0]: #{m1[0, 0]}"
m1[0, 0] = 10
puts "m1[0, 0] after set: #{m1[0, 0]}"
puts "m1 + m2: #{(m1 + m2).to_s}"

# string-like operators
puts "\n--- String-like Operators ---"
class Name
  include Comparable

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

  def to_s
    "#{@first} #{@last}"
  end
end

n1 = Name.new("John", "Doe")
n2 = Name.new("Jane", "Smith")
puts "n1 + n2: #{n1 + n2}"
puts "n1 * 2: #{n1 * 2}"
puts "n1 < n2: #{n1 < n2}"

# DSL with operators
puts "\n--- DSL with Operators ---"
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

  def to_s
    @conditions.map { |c| "#{c[:field]} #{c[:op]} #{c[:value]}" }.join(" AND ")
  end
end

query = Query.new
query.==(:name, "Alice")
query.>(:age, 25)
puts "query: #{query.to_s}"

# math expression parser
puts "\n--- Math Expression ---"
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

expr = Number.new(2) + Number.new(3) * Number.new(4)
puts "expr: #{expr}"

puts "\nSESSION50-OK"
