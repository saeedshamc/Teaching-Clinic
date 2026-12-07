# جلسه ۳۷ — attr_accessor/reader/writer

## اهداف یادگیری
- attr_reader برای read-only attributes
- attr_writer برای write-only attributes
- attr_accessor برای read-write attributes
- 언제 از هر کدام استفاده شود
- Manual getters/setters

## attr_reader

```ruby
# attr_reader — فقط getter
class Person
  attr_reader :name, :age

  def initialize(name, age)
    @name = name
    @age = age
  end
end

alice = Person.new("Alice", 30)
puts alice.name  # => Alice
puts alice.age   # => 30

# بدون setter — نمی‌توان مقدار را تغییر داد
alice.name = "Bob"  # => NoMethodError
```

## attr_writer

```ruby
# attr_writer — فقط setter
class Person
  attr_writer :name

  def initialize(name)
    @name = name
  end

  def name
    @name
  end
end

alice = Person.new("Alice")
alice.name = "Bob"  # OK
puts alice.name     # => Bob

# بدون getter — نمی‌توان مقدار را خواند
puts alice.name  # => NoMethodError (اگر getter تعریف نشده باشد)
```

## attr_accessor

```ruby
# attr_accessor — getter و setter
class Person
  attr_accessor :name, :age

  def initialize(name, age)
    @name = name
    @age = age
  end
end

alice = Person.new("Alice", 30)
puts alice.name  # => Alice
alice.name = "Bob"
puts alice.name  # => Bob
```

## Manual Getters/Setters

```ruby
# manual getter با logic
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
puts t.celsius    # => 25
puts t.fahrenheit # => 77.0
t.celsius = 30
puts t.celsius    # => 30
```

## Protected Attributes

```ruby
# protected — فقط برای internal use
class BankAccount
  attr_reader :balance
  attr_accessor :owner

  def initialize(owner, balance)
    @owner = owner
    @balance = balance
  end

  def transfer_to(other_account, amount)
    @balance -= amount
    other_account.balance += amount  # دسترسی به protected
  end

  protected

  attr_accessor :balance  # protected — فقط internal
end
```

## Private Attributes

```ruby
# private — فقط برای internal use
class Counter
  attr_reader :count

  def initialize
    @count = 0
  end

  def increment
    @count += 1
  end

  private

  attr_writer :count  # private — فقط internal
end

c = Counter.new
c.increment
puts c.count  # => 1
c.count = 5   # => NoMethodError (private)
```

## Practical Patterns

### Immutable Objects

```ruby
# immutable — فقط attr_reader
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
puts "p: #{p.x},#{p.y}"   # => 1,2
puts "p2: #{p2.x},#{p2.y}" # => 4,6
```

### Validation in Setter

```ruby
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
```

## کد این جلسه

`code/main.rb` — دمو attr_accessor/reader/writer.
