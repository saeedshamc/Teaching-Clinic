# جلسه ۵۴ — Capstone: Class Hierarchy

## اهداف یادگیری
- ترکیب همهٔ مفاهیم OOP فاز ۳
- Class hierarchy با inheritance
- Modules برای mixins
- Design patterns (Factory، Builder، Decorator)
- Comparable برای sorting
- method_missing برای dynamic behavior
- Practical capstone project

## Capstone Project: E-commerce System

یک سیستم e-commerce کامل با class hierarchy:

```ruby
# Base classes
class Entity
  include Identifiable
  include Timestampable
  include Loggable
end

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
  end

  def <=>(other)
    price <=> other.price
  end

  def in_stock?
    @stock > 0
  end

  def restock(amount)
    @stock += amount
  end

  def sell(quantity = 1)
    raise "Out of stock" unless in_stock?
    raise "Not enough stock" if @stock < quantity
    @stock -= quantity
  end
end

class DigitalProduct < Product
  attr_reader :download_url

  def initialize(name, price, download_url)
    super(name, price, :digital, Float::INFINITY)
    @download_url = download_url
  end

  def sell(quantity = 1)
    # digital products don't track stock
    super(0)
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
```

## کد این جلسه

`code/main.rb` — دمو capstone class hierarchy.
