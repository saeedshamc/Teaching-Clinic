# جلسه ۴۶ — method_missing و respond_to؟ Demo
puts "=== method_missing و respond_to؟ ==="

# method_missing
puts "\n--- method_missing ---"
class DynamicPerson
  def method_missing(name, *args)
    if name.to_s.start_with?("get_")
      attr = name.to_s.sub("get_", "")
      puts "  Getting #{attr}"
      instance_variable_get("@#{attr}")
    elsif name.to_s.start_with?("set_")
      attr = name.to_s.sub("set_", "")
      puts "  Setting #{attr} to #{args.first}"
      instance_variable_set("@#{attr}", args.first)
    else
      super
    end
  end

  def respond_to_missing?(name, include_private = false)
    name.to_s.start_with?("get_") || name.to_s.start_with?("set_") || super
  end
end

person = DynamicPerson.new
person.set_name("Alice")
puts "get_name: #{person.get_name}"
puts "respond_to?(:get_name): #{person.respond_to?(:get_name)}"
puts "respond_to?(:set_name): #{person.respond_to?(:set_name)}"
puts "respond_to?(:unknown): #{person.respond_to?(:unknown)}"

# respond_to_missing?
puts "\n--- respond_to_missing? ---"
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
puts "proxy.greet: #{proxy.greet}"
puts "proxy.process: #{proxy.process}"
puts "proxy.respond_to?(:greet): #{proxy.respond_to?(:greet)}"

# dynamic method generation
puts "\n--- Dynamic Method Generation ---"
class Product
  attr_accessor :name, :price, :quantity

  def initialize(name, price, quantity)
    @name = name
    @price = price
    @quantity = quantity
  end

  def method_missing(name, *args)
    if name.to_s =~ /^(\w+)_(plus|minus|times|divided_by)$/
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
puts "price after plus: #{product.price}"
product.quantity_times(2)
puts "quantity after times: #{product.quantity}"
product.price_divided_by(2)
puts "price after divided_by: #{product.price}"

# DSL construction
puts "\n--- DSL Construction ---"
class Config
  def initialize
    @settings = {}
  end

  def method_missing(name, *args, &block)
    if block_given?
      @settings[name] = Config.new
      @settings[name].instance_eval(&block)
    elsif args.empty?
      @settings[name]
    else
      @settings[name] = args.first
    end
  end

  def respond_to_missing?(name, include_private = false)
    true
  end
end

config = Config.new
config.database do
  host "localhost"
  port 5432
  name "mydb"
end

config.cache do
  ttl 300
  max_size 1000
end

puts "database.host: #{config.database.host}"
puts "database.port: #{config.database.port}"
puts "cache.ttl: #{config.cache.ttl}"

# proxy pattern
puts "\n--- Proxy Pattern ---"
class SafeArray
  def initialize(data = [])
    @data = data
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
puts "arr.map: #{arr.map { |x| x * 2 }.inspect}"

# ORM-like interface
puts "\n--- ORM-like Interface ---"
class Model
  def self.find_by(field, value)
    new.tap { |m| m.instance_variable_set("@#{field}", value) }
  end

  def self.method_missing(name, *args)
    if name.to_s =~ /^find_by_(\w+)$/
      find_by($1, args.first)
    else
      super
    end
  end

  def self.respond_to_missing?(name, include_private = false)
    name.to_s =~ /^find_by_/ || super
  end
end

user = Model.find_by_name("Alice")
puts "user found: #{user.inspect}"

# query builder
puts "\n--- Query Builder ---"
class QueryBuilder
  def initialize
    @conditions = []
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

  def respond_to_missing?(name, include_private = false)
    name.to_s =~ /^(where|order_by)_/ || super
  end

  def build
    {
      conditions: @conditions,
      order: @order
    }
  end
end

query = QueryBuilder.new
query.where_name("Alice").where_age(30).order_by_name
puts "query: #{query.build.inspect}"

puts "\nSESSION46-OK"
