# جلسه ۶ — Symbols Demo
puts "=== Symbols Demo ==="

# What is a symbol?
puts "\n--- Symbol Basics ---"
name = :alice
puts "Symbol: #{name}"
puts "Class: #{name.class}"
puts "Inspect: #{name.inspect}"
puts "Frozen: #{name.frozen?}"

# Symbol vs String
puts "\n--- Symbol vs String ---"
sym = :hello
str = "hello"
puts "Symbol == String: #{sym == str}"  # false
puts "Symbol.to_s: #{sym.to_s}"
puts "String.to_sym: #{str.to_sym}"
puts "Symbol equal?: #{sym.equal?(:hello)}"  # true
puts "String equal?: #{str.equal?("hello")}"  # false

# Creating symbols
puts "\n--- Creating Symbols ---"
dynamic = "save"
puts "Dynamic symbol: :#{dynamic}_user"
puts "Interpolated: #{:"#{dynamic}_user"}"

# Symbols in hashes
puts "\n--- Symbols as Hash Keys ---"
hash = { name: "Alice", age: 30, city: "Tehran" }
puts "Hash: #{hash.inspect}"
puts "hash[:name]: #{hash[:name]}"
puts "hash['name']: #{hash['name'].inspect}"  # nil
puts "Keys: #{hash.keys.inspect}"
puts "Keys as strings: #{hash.keys.map(&:to_s).inspect}"

# Old hash syntax
old_hash = { :name => "Bob", :age => 25 }
puts "Old syntax: #{old_hash.inspect}"

# Symbols as enums
puts "\n--- Symbols as Enums ---"
class Status
  PENDING = :pending
  ACTIVE = :active
  DONE = :done
end

status = Status::ACTIVE
puts "Status: #{status}"

case status
when :pending then puts "Pending"
when :active then puts "Active"
when :done then puts "Done"
else puts "Unknown"
end

# Keyword arguments
puts "\n--- Keyword Arguments ---"
def greet(name:, age: 0, city: "Unknown")
  puts "#{name}, #{age}, #{city}"
end

greet(name: "Alice", age: 30)
greet(name: "Bob", city: "Tehran")

# **kwargs
def process(**options)
  options.each { |k, v| puts "  #{k}: #{v}" }
end
puts "Process options:"
process(name: "Charlie", active: true, score: 95)

# Symbols in method_missing
puts "\n--- method_missing with Symbols ---"
class Calculator
  def method_missing(method_name, *args)
    if method_name.to_s.start_with?("add_")
      puts "Adding something!"
      0
    else
      super
    end
  end

  def respond_to_missing?(method_name, include_private = false)
    method_name.to_s.start_with?("add_") || super
  end
end

calc = Calculator.new
calc.add_numbers  # => Adding something!
puts "responds to add?: #{calc.respond_to?(:add_numbers)}"

# Symbol array
puts "\n--- Symbol Arrays ---"
colors = %i[red green blue]
puts "Colors: #{colors.inspect}"
puts "First: #{colors.first}"

# Symbol to_proc
puts "\n--- Symbol to_proc ---"
words = ["hello", "world", "ruby"]
puts "Upcase: #{words.map(&:upcase).inspect}"
puts "Length: #{words.map(&:length).inspect}"

puts "\nSESSION06-OK"
