# جلسه ۳۷ — attr_accessor/reader/writer Demo
puts "=== attr_accessor/reader/writer ==="

# attr_reader
puts "\n--- attr_reader ---"
class PersonReader
  attr_reader :name, :age

  def initialize(name, age)
    @name = name
    @age = age
  end
end

alice = PersonReader.new("Alice", 30)
puts "name: #{alice.name}"
puts "age: #{alice.age}"

begin
  alice.name = "Bob"
rescue NoMethodError => e
  puts "  Cannot set name: #{e.message}"
end

# attr_writer
puts "\n--- attr_writer ---"
class PersonWriter
  attr_writer :name

  def initialize(name)
    @name = name
  end

  def name
    @name
  end
end

alice = PersonWriter.new("Alice")
alice.name = "Bob"
puts "name after set: #{alice.name}"

# attr_accessor
puts "\n--- attr_accessor ---"
class PersonAccessor
  attr_accessor :name, :age

  def initialize(name, age)
    @name = name
    @age = age
  end
end

alice = PersonAccessor.new("Alice", 30)
puts "name: #{alice.name}"
alice.name = "Bob"
puts "name after set: #{alice.name}"

# manual getters/setters
puts "\n--- Manual Getters/Setters ---"
class Temperature
  def initialize(celsius)
    @celsius = celsius
  end

  def celsius
    @celsius
  end

  def fahrenheit
    (@celsius * 9 / 5) + 32
  end

  def celsius=(value)
    raise "Invalid temperature" if value < -273.15
    @celsius = value
  end
end

t = Temperature.new(25)
puts "celsius: #{t.celsius}"
puts "fahrenheit: #{t.fahrenheit}"
t.celsius = 30
puts "after set: #{t.celsius}"

begin
  t.celsius = -300
rescue RuntimeError => e
  puts "  Error: #{e.message}"
end

# protected attributes
puts "\n--- Protected Attributes ---"
class BankAccount
  attr_reader :owner

  def initialize(owner, balance)
    @owner = owner
    @balance = balance
  end

  def transfer_to(other_account, amount)
    @balance -= amount
    other_account.balance += amount
  end

  def show_balance
    puts "  #{@owner} balance: #{@balance}"
  end

  protected

  attr_accessor :balance
end

account1 = BankAccount.new("Alice", 1000)
account2 = BankAccount.new("Bob", 500)
account1.transfer_to(account2, 200)
account1.show_balance
account2.show_balance

begin
  account1.balance = 9999
rescue NoMethodError => e
  puts "  Cannot set balance directly: protected"
end

# private attributes
puts "\n--- Private Attributes ---"
class Counter
  attr_reader :count

  def initialize
    @count = 0
  end

  def increment
    @count += 1
  end

  private

  attr_writer :count
end

c = Counter.new
c.increment
c.increment
puts "count: #{c.count}"
begin
  c.count = 5
rescue NoMethodError => e
  puts "  Cannot set count: #{e.message}"
end

# immutable objects
puts "\n--- Immutable Objects ---"
class Point
  attr_reader :x, :y

  def initialize(x, y)
    @x = x
    @y = y
  end

  def move(dx, dy)
    Point.new(@x + dx, @y + dy)
  end
end

p = Point.new(1, 2)
p2 = p.move(3, 4)
puts "p: #{p.x},#{p.y}"
puts "p2: #{p2.x},#{p2.y}"

# validation in setter
puts "\n--- Validation in Setter ---"
class Age
  attr_reader :value

  def initialize(value)
    self.value = value
  end

  def value=(new_value)
    raise "Age must be positive" if new_value < 0
    @value = new_value
  end
end

age = Age.new(25)
puts "age: #{age.value}"
begin
  age.value = -5
rescue RuntimeError => e
  puts "  Error: #{e.message}"
end

puts "\nSESSION37-OK"
