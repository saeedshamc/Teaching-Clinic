# پروژهٔ جلسه ۴۸ — Product Comparison Solution
puts "=== Product Comparison ==="

class Product
  include Comparable

  attr_reader :name, :category, :price, :rating, :stock

  def initialize(name, category, price, rating, stock)
    @name = name
    @category = category
    @price = price
    @rating = rating
    @stock = stock
  end

  # spaceship for Comparable
  def <=>(other)
    return nil unless other.is_a?(Product)
    # sort by category, then price, then rating desc
    result = category <=> other.category
    result = price <=> other.price if result == 0
    result = other.rating <=> rating if result == 0
    result
  end

  def ==(other)
    other.is_a?(Product) && @name == other.name && @category == other.category
  end

  def eql?(other)
    self == other
  end

  def hash
    [@name, @category].hash
  end

  def to_s
    "#{name} (#{category}) - $#{price} - #{rating}★"
  end
end

# Create products
products = [
  Product.new("iPhone 15", "Electronics", 999, 4.5, 50),
  Product.new("MacBook Pro", "Electronics", 1999, 4.8, 20),
  Product.new("AirPods", "Electronics", 179, 4.3, 100),
  Product.new("The Pragmatic Programmer", "Books", 49, 4.9, 30),
  Product.new("Clean Code", "Books", 45, 4.7, 25),
  Product.new("Design Patterns", "Books", 55, 4.6, 15),
  Product.new("Nike Air Max", "Shoes", 120, 4.2, 40),
  Product.new("Adidas Ultraboost", "Shoes", 180, 4.4, 35)
]

puts "All products:"
products.each { |p| puts "  #{p}" }

puts "\nSorted by category, price, rating:"
products.sort.each { |p| puts "  #{p}" }

puts "\nElectronics only:"
electronics = products.select { |p| p.category == "Electronics" }
electronics.sort.each { |p| puts "  #{p}" }

puts "\nBooks under $50:"
cheap_books = products.select { |p| p.category == "Books" && p.price < 50 }
cheap_books.sort.each { |p| puts "  #{p}" }

# Price range
puts "\nPrice range $50-$150:"
range = products.select { |p| p.price >= 50 && p.price <= 150 }
range.sort.each { |p| puts "  #{p}" }

# Set with products
puts "\nSet operations:"
require 'set'
product_set = Set.new
product_set.add(products[0])
product_set.add(products[0])  # duplicate
product_set.add(products[3])
puts "  Set size: #{product_set.size}"

# Product equality
puts "\nProduct equality:"
p1 = Product.new("Test", "Books", 10, 4.0, 5)
p2 = Product.new("Test", "Books", 20, 5.0, 10)
p3 = Product.new("Other", "Books", 10, 4.0, 5)
puts "  p1 == p2: #{p1 == p2}  (same name/category)"
puts "  p1 == p3: #{p1 == p3}  (different name)"

# Min/max
puts "\nMin/Max:"
puts "  Cheapest: #{products.min_by(&:price)}"
puts "  Most expensive: #{products.max_by(&:price)}"
puts "  Highest rated: #{products.max_by(&:rating)}"

puts "\nPROJECT-COMPLETE"
