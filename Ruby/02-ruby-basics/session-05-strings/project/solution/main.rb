# پروژهٔ جلسه ۵ — String Processor Solution
puts "=== String Processor ==="

# Build string with interpolation
name = "Saeed"
language = "Ruby"
puts "Hello, #{name}! Learning #{language}."

# Case conversion
text = "hello world ruby"
puts "Original: #{text}"
puts "Upper: #{text.upcase}"
puts "Capitalized: #{text.capitalize}"
puts "Swapped: #{text.swapcase}"

# Search and replace
sentence = "The quick brown fox jumps over the lazy dog"
puts "Contains 'fox': #{sentence.include?('fox')}"
puts "Index of 'brown': #{sentence.index('brown')}"
puts "Replace 'fox' with 'cat': #{sentence.sub('fox', 'cat')}"
puts "Replace all 'o' with '0': #{sentence.gsub('o', '0')}"

# Split and join
csv = "name,age,city"
fields = csv.split(",")
puts "Fields: #{fields.inspect}"
puts "Joined: #{fields.join(' | ')}"

# Heredoc for template
template = <<~TEMPLATE
  Dear #{name},
  
  Thank you for learning #{language}!
  
  Best regards,
  The Team
TEMPLATE
puts "\n--- Template ---"
puts template

# String builder (performance)
result = +""
100.times { result << "x" }
puts "Built string length: #{result.length}"

puts "\nPROJECT-COMPLETE"
