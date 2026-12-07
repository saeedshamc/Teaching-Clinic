# جلسه ۵ — Strings Demo
puts "=== Strings Demo ==="

# String literals
puts "\n--- String Literals ---"
name = 'Alice'
puts 'Single quotes: #{name}'  # no interpolation
puts "Double quotes: #{name}"  # interpolation

# %q and %Q
puts %q{This is %q}
puts %Q{This is %Q with #{name}}

# word arrays
words = %w[hello world ruby]
puts "Words: #{words.inspect}"

symbols = %i[hello world ruby]
puts "Symbols: #{symbols.inspect}"

# Interpolation
puts "\n--- Interpolation ---"
name = "Alice"
age = 30
puts "Name: #{name}, Age: #{age}"
puts "Uppercase: #{name.upcase}"
puts "Calculation: #{10 + 5}"
puts "Array: #{[1,2,3].map { |x| x * 2 }.inspect}"

# Case methods
puts "\n--- Case Methods ---"
puts "hello".upcase
puts "WORLD".downcase
puts "Hello World".capitalize
puts "hello".swapcase

# Whitespace
puts "\n--- Whitespace ---"
puts "  hello  ".strip.inspect
puts "  hello  ".lstrip.inspect
puts "  hello  ".rstrip.inspect
puts "a\nb\nc".chomp.inspect

# Search
puts "\n--- Search ---"
puts "hello world".include?("world")
puts "hello".start_with?("he")
puts "hello".end_with?("lo")
puts "hello world".index("world")
puts "hello world".rindex("o")

# Substitution
puts "\n--- Substitution ---"
puts "hello world".sub("world", "Ruby")
puts "hello world".gsub("o", "0")
puts "hello".tr("el", "ip")

# Split & Join
puts "\n--- Split & Join ---"
puts "a,b,c".split(",").inspect
puts "a b  c".split.inspect
puts ["a", "b", "c"].join(",")
puts ["a", "b"].join

# Length & Iteration
puts "\n--- Length & Iteration ---"
puts "hello".length
puts "hello".size
puts "hello".empty?
puts "".empty?
puts "hello".chars.inspect

# Comparison
puts "\n--- Comparison ---"
puts "apple" < "banana"
puts "apple" == "apple"
puts "abc" <=> "abd"

# Mutation vs non-mutation
puts "\n--- Mutation ---"
s = "hello"
s2 = s.upcase
puts "Original: #{s}"
puts "Modified: #{s2}"
s.upcase!
puts "After upcase!: #{s}"

# Heredocs
puts "\n--- Heredocs ---"
text = <<~TEXT
  This is a
  multi-line
  string
TEXT
puts text

name = "World"
greeting = <<~MSG
  Hello, #{name}!
  Welcome to Ruby.
MSG
puts greeting

raw = <<'RAW'
No #{interpolation} here
RAW
puts raw

puts "\nSESSION05-OK"
