# پروژهٔ جلسه ۱ — Hello Ruby Solution
puts "=== Hello Ruby Project ==="
puts "Ruby #{RUBY_VERSION} on #{RUBY_PLATFORM}"

# Types demo
puts "\n--- Types ---"
[42, "hello", nil, :symbol, [1,2], {a: 1}].each do |obj|
  puts "#{obj.inspect} => #{obj.class}"
end

# Array processing
puts "\n--- Array Processing ---"
numbers = (1..10).to_a
squares = numbers.map { |n| n * n }
evens = numbers.select { |n| n.even? }
puts "Squares: #{squares.inspect}"
puts "Evens: #{evens.inspect}"

# Hash demo
puts "\n--- Hash ---"
person = {
  name: "Saeed",
  age: 30,
  skills: ["Ruby", "Python", "JavaScript"]
}
person.each do |key, value|
  puts "#{key}: #{value}"
end

puts "\nPROJECT-COMPLETE"
