# جلسه ۵۴ — Capstone: Class Hierarchy Demo
puts "=== Capstone: Class Hierarchy ==="

# Mixins
module Identifiable
  @@counter = 0

  def id
    @id ||= "#{self.class.name}_#{@@counter += 1}"
  end
end

module Timestampable
  def created_at
    @created_at ||= Time.now
  end
end

module Loggable
  def log(message)
    puts "  [#{self.class}] #{message}"
  end
end

module Taggable
  def tags
    @tags ||= []
  end

  def add_tag(tag)
    tags << tag unless tags.include?(tag)
  end
end

# Base entity
class Entity
  include Identifiable
  include Timestampable
  include Loggable

  def initialize
    log "Initialized"
  end
end

# Product hierarchy
class Product < Entity
  include Comparable
  include Taggable

  attr_reader :name, :price, :category, :stock

  def initialize(name, price, category, stock = 0)
    @name = name
    @price = price
    @category = category
    @stock = stock
    super()
    add_tag(category)
  end

  def <=>(other)
    price <=> other.price
  end

  def in_stock?
    @stock > 0
  end

  def restock(amount)
    @stock += amount
    log "Restocked #{amount}"
  end

  def sell(quantity = 1)
    raise "Out of stock" unless in_stock?
    raise "Not enough stock" if @stock < quantity
    @stock -= quantity
    log "Sold #{quantity}"
  end
end

class DigitalProduct < Product
  attr_reader :download_url

  def initialize(name, price, download_url)
    super(name, price, :digital, Float::INFINITY)
    @download_url = download_url
  end

  def sell(quantity = 1)
    log "Digital product sold"
  end
end

class PhysicalProduct < Product
  attr_reader :weight, :dimensions

  def initialize(name, price, category, stock, weight, dimensions)
    super(name, price, category, stock)
    @weight = weight
    @dimensions = dimensions
  end

  def shipping_cost
    @weight * 2
  end
end

# Customer
class Customer < Entity
  include Taggable

  attr_reader :name, :email, :orders

  def initialize(name, email)
    @name = name
    @email = email
    @orders = []
    super()
  end

  def add_order(order)
    @orders << order
  end

  def total_spent
    @orders.sum(&:total)
  end
end

# Order
class Order < Entity
  attr_reader :customer, :items, :status

  def initialize(customer)
    @customer = customer
    @items = []
    @status = :pending
    super()
  end

  def add_item(product, quantity = 1)
    @items << {product: product, quantity: quantity}
  end

  def total
    @items.sum { |item| item[:product].price * item[:quantity] }
  end

  def confirm
    @items.each do |item|
      item[:product].sell(item[:quantity])
    end
    @status = :confirmed
    @customer.add_order(self)
    log "Order confirmed"
  end
end

# Store
class Store
  include Enumerable

  attr_reader :products, :customers

  def initialize
    @products = []
    @customers = []
  end

  def each(&block)
    @products.each(&block)
  end

  def add_product(product)
    @products << product
  end

  def add_customer(customer)
    @customers << customer
  end

  def find_product(name)
    @products.find { |p| p.name == name }
  end

  def find_customer(email)
    @customers.find { |c| c.email == email }
  end
end

# Create store
puts "Creating store..."
store = Store.new

# Add products
iphone = PhysicalProduct.new("iPhone 15", 999, "Electronics", 50, 0.2, "6x3x0.7")
macbook = PhysicalProduct.new("MacBook Pro", 1999, "Electronics", 20, 2.0, "14x10x1")
ruby_book = PhysicalProduct.new("Ruby Book", 49, "Books", 100, 0.5, "9x6x1")
ruby_course = DigitalProduct.new("Ruby Course", 199, "https://example.com/course")

store.add_product(iphone)
store.add_product(macbook)
store.add_product(ruby_book)
store.add_product(ruby_course)

# Add tags
iphone.add_tag("smartphone")
iphone.add_tag("apple")
ruby_book.add_tag("programming")
ruby_course.add_tag("programming")
ruby_course.add_tag("online")

# Add customers
alice = Customer.new("Alice", "alice@example.com")
bob = Customer.new("Bob", "bob@example.com")

store.add_customer(alice)
store.add_customer(bob)

# Create orders
puts "\nCreating orders..."
order1 = Order.new(alice)
order1.add_item(iphone, 1)
order1.add_item(ruby_book, 2)
order1.confirm

order2 = Order.new(bob)
order2.add_item(macbook, 1)
order2.add_item(ruby_course, 1)
order2.confirm

# Display results
puts "\nStore products:"
store.each { |p| puts "  #{p.name} (#{p.category}) - $#{p.price} - Stock: #{p.stock}" }

puts "\nSorted products by price:"
store.sort.each { |p| puts "  #{p.name}: $#{p.price}" }

puts "\nCustomers:"
store.customers.each do |c|
  puts "  #{c.name} <#{c.email}>"
  puts "    Orders: #{c.orders.size}"
  puts "    Total spent: $#{c.total_spent}"
end

puts "\nProduct tags:"
store.each do |p|
  puts "  #{p.name}: #{p.tags.join(", ")}"
end

puts "\nOrder details:"
store.customers.each do |c|
  c.orders.each do |order|
    puts "  #{c.name}'s order #{order.id}:"
    order.items.each do |item|
      puts "    #{item[:product].name} x#{item[:quantity]} = $#{item[:product].price * item[:quantity]}"
    end
    puts "    Total: $#{order.total}"
    puts "    Status: #{order.status}"
  end
end

puts "\nSESSION54-OK"
