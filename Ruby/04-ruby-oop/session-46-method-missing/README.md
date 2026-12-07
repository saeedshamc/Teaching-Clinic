# جلسه ۴۶ — method_missing و respond_to؟

## اهداف یادگیری
- `method_missing` برای dynamic method dispatch
- `respond_to_missing?` برای introspection
- Dynamic method generation
- Proxy و decorator patterns
- DSL (Domain Specific Language) construction
- Practical use cases

## method_missing

```ruby
class DynamicPerson
  def method_missing(name, *args)
    if name.to_s.start_with?("get_")
      attr = name.to_s.sub("get_", "")
      puts "Getting #{attr}"
      instance_variable_get("@#{attr}")
    elsif name.to_s.start_with?("set_")
      attr = name.to_s.sub("set_", "")
      puts "Setting #{attr} to #{args.first}"
      instance_variable_set("@#{attr}", args.first)
    else
      super  # call default method_missing
    end
  end

  def respond_to_missing?(name, include_private = false)
    name.to_s.start_with?("get_") || name.to_s.start_with?("set_") || super
  end
end

person = DynamicPerson.new
person.set_name("Alice")
puts person.get_name  # => Alice
puts person.respond_to?(:get_name)  # => true
```

## respond_to_missing؟

```ruby
class Proxy
  def initialize(target)
    @target = target
  end

  def method_missing(name, *args, &block)
    @target.send(name, *args, &block)
  end

  def respond_to_missing?(name, include_private = false)
    @target.respond_to?(name, include_private) || super
  end
end

class Service
  def greet; "Hello!"; end
  def process; "Processing"; end
end

proxy = Proxy.new(Service.new)
puts proxy.greet    # => Hello!
puts proxy.process  # => Processing
puts proxy.respond_to?(:greet)  # => true
```

## Dynamic Method Generation

```ruby
class Product
  attr_accessor :name, :price, :quantity

  def initialize(name, price, quantity)
    @name = name
    @price = price
    @quantity = quantity
  end

  def method_missing(name, *args)
    if name.to_s =~ /^(\w+)_(.+)$/
      field, operation = $1.to_sym, $2.to_sym
      if instance_variable_defined?("@#{field}")
        value = instance_variable_get("@#{field}")
        case operation
        when :plus
          instance_variable_set("@#{field}", value + args.first)
        when :minus
          instance_variable_set("@#{field}", value - args.first)
        when :times
          instance_variable_set("@#{field}", value * args.first)
        when :divided_by
          instance_variable_set("@#{field}", value / args.first)
        else
          super
        end
      else
        super
      end
    else
      super
    end
  end

  def respond_to_missing?(name, include_private = false)
    name.to_s =~ /^(\w+)_(plus|minus|times|divided_by)$/ &&
      instance_variable_defined?("@#{$1}") || super
  end
end

product = Product.new("Book", 100, 10)
product.price_plus(50)
puts product.price  # => 150
product.quantity_times(2)
puts product.quantity  # => 20
```

## DSL Construction

```ruby
class Config
  def initialize
    @settings = {}
  end

  def method_missing(name, *args, &block)
    if block_given?
      @settings[name] = Config.new
      instance_eval(&block)
    elsif args.empty?
      @settings[name]
    else
      @settings[name] = args.first
    end
  end

  def respond_to_missing?(name, include_private = false)
    true  # respond to everything
  end
end

config = Config.new
config.database do
  config.host "localhost"
  config.port 5432
  config.name "mydb"
end

config.cache do
  config.ttl 300
  config.max_size 1000
end

puts config.database.host  # => localhost
puts config.cache.ttl     # => 300
```

## Proxy Pattern

```ruby
class SafeArray
  def initialize
    @data = []
  end

  def method_missing(name, *args, &block)
    result = @data.send(name, *args, &block)
    result.is_a?(Array) ? SafeArray.new(result) : result
  end

  def respond_to_missing?(name, include_private = false)
    @data.respond_to?(name, include_private) || super
  end

  def <<(item)
    @data << item
    self
  end
end

arr = SafeArray.new
arr << 1 << 2 << 3
puts arr.map { |x| x * 2 }.inspect  # => [2, 4, 6]
```

## Practical Use Cases

### ORM-like Interface

```ruby
class Model
  def self.find_by(field, value)
    # dynamic finder
    new.tap { |m| m.instance_variable_set("@#{field}", value) }
  end

  def method_missing(name, *args)
    if name.to_s =~ /^find_by_(\w+)$/
      field = $1
      self.class.find_by(field, args.first)
    else
      super
    end
  end
end

user = Model.find_by_name("Alice")
```

### Builder Pattern

```ruby
class QueryBuilder
  def initialize
    @conditions = []
    @select = []
    @order = []
  end

  def method_missing(name, *args)
    if name.to_s =~ /^where_(\w+)$/
      @conditions << "#{name.to_s.sub("where_", "")} = #{args.first}"
      self
    elsif name.to_s =~ /^order_by_(\w+)$/
      @order << name.to_s.sub("order_by_", "")
      self
    else
      super
    end
  end

  def build
    {
      conditions: @conditions,
      select: @select,
      order: @order
    }
  end
end

query = QueryBuilder.new
query.where_name("Alice").where_age(30).order_by_name
puts query.build.inspect
```

## کد این جلسه

`code/main.rb` — دمو method_missing.
