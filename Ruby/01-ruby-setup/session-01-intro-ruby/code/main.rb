# جلسه ۱ — معرفی Ruby
puts "=== Ruby Introduction ==="
puts "Ruby version: #{RUBY_VERSION}"
puts "Platform: #{RUBY_PLATFORM}"

# Everything is an object in Ruby
puts "\n--- Everything is an Object ---"
puts 42.class      # => Integer
puts "hello".class  # => String
puts nil.class     # => NilClass
puts :symbol.class # => Symbol
puts [1,2,3].class # => Array
puts({a: 1}.class) # => Hash

# Methods on basic types
puts "\n--- Methods on Basic Types ---"
puts "hello".upcase        # => HELLO
puts 42.to_s               # => "42"
puts 3.14159.round(2)      # => 3.14
puts nil.nil?              # => true

# Ruby's elegance
puts "\n--- Ruby Elegance ---"
names = ["Alice", "Bob", "Charlie", "Diana"]
adults = names.select { |name| name.length > 3 }
puts "Adults: #{adults.inspect}"

# String interpolation
name = "World"
puts "\nHello, #{name}!"

# Symbol explanation
puts "\n--- Symbols ---"
status = :active
puts "Status: #{status}"
puts "Symbol class: #{status.class}"

# Quick demo of Ruby's expressiveness
puts "\n--- Expressiveness ---"
# FizzBuzz in one line
puts (1..20).map { |i| i % 15 == 0 ? "FizzBuzz" : i % 3 == 0 ? "Fizz" : i % 5 == 0 ? "Buzz" : i }.join(", ")

puts "\nSESSION01-OK"
