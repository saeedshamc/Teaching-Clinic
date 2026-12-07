# جلسه ۲۸ — Searching Methods Demo
puts "=== Searching Methods ==="

# find/detect
puts "\n--- find/detect ---"
puts "find (>3): #{[1, 2, 3, 4, 5].find { |x| x > 3 }}"
puts "detect (>3): #{[1, 2, 3, 4, 5].detect { |x| x > 3 }}"
puts "find (>10): #{[1, 2, 3].find { |x| x > 10 }.inspect}"
puts "find_index (>3): #{[1, 2, 3, 4, 5].find_index { |x| x > 3 }}"
puts "find_index (>10): #{[1, 2, 3, 4, 5].find_index { |x| x > 10 }.inspect}"

# find with complex condition
puts "\n--- find with complex condition ---"
users = [
  {name: "Alice", age: 30, active: true},
  {name: "Bob", age: 25, active: false},
  {name: "Charlie", age: 35, active: true}
]
adult = users.find { |u| u[:age] >= 18 && u[:active] }
puts "Adult active: #{adult.inspect}"

# any?
puts "\n--- any? ---"
puts "any? (>3): #{[1, 2, 3, 4, 5].any? { |x| x > 3 }}"
puts "any? (>10): #{[1, 2, 3, 4, 5].any? { |x| x > 10 }}"
puts "any? without block: #{[1, nil, 3].any?}"
puts "any? nil,false: #{[nil, false].any?}"
puts "any?(&:even?): #{[1, 2, 3, 4, 5].any?(&:even?)}"

# all?
puts "\n--- all? ---"
puts "all? (>0): #{[1, 2, 3, 4, 5].all? { |x| x > 0 }}"
puts "all? (>3): #{[1, 2, 3, 4, 5].all? { |x| x > 3 }}"
puts "all? without block: #{[1, 2, 3].all?}"
puts "all? with nil: #{[1, nil, 3].all?}"
puts "all?(&:positive?): #{[1, 2, 3, 4, 5].all?(&:positive?)}"

# none?
puts "\n--- none? ---"
puts "none? (>10): #{[1, 2, 3, 4, 5].none? { |x| x > 10 }}"
puts "none? (>3): #{[1, 2, 3, 4, 5].none? { |x| x > 3 }}"
puts "none? without block: #{[nil, false, nil].none?}"
puts "none?(&:even?): #{[1, 3, 5, 7].none?(&:even?)}"

# count
puts "\n--- count ---"
puts "count: #{[1, 2, 3, 4, 5].count}"
puts "count even: #{[1, 2, 3, 4, 5].count(&:even?)}"
puts "count(2): #{[1, 2, 2, 3, 3, 3].count(2)}"
puts "count(nil): #{[1, nil, 2, nil, 3].count(nil)}"

# Practical patterns
puts "\n--- Practical Patterns ---"
# Find user by criteria
users = [
  {id: 1, name: "Alice", age: 30, role: "admin"},
  {id: 2, name: "Bob", age: 25, role: "user"},
  {id: 3, name: "Charlie", age: 35, role: "admin"}
]

puts "Find by id: #{users.find { |u| u[:id] == 2 }.inspect}"
puts "Find admin over 30: #{users.find { |u| u[:role] == "admin" && u[:age] > 30 }.inspect}"
puts "Any admin: #{users.any? { |u| u[:role] == "admin" }}"
puts "All users have role: #{users.all? { |u| u[:role] }}"

# Validation
puts "\n--- Validation ---"
numbers = [1, 2, 3, 4, 5]
puts "All positive: #{numbers.all?(&:positive?)}"
puts "Any negative: #{numbers.any? { |x| x < 0 }}"
puts "No zeros: #{numbers.none?(&:zero?)}"

# Search in strings
puts "\n--- String Search ---"
emails = ["alice@example.com", "bob@test.org", "charlie@company.net"]
puts "Find test.org: #{emails.find { |e| e.include?("@test.org") }}"
puts "Any invalid: #{emails.any? { |e| !e.include?("@") }}"
puts "All have domain: #{emails.all? { |e| e.include?(".") }}"

# Performance demo
puts "\n--- Performance ---"
require 'benchmark'
large_array = (1..100_000).to_a

puts "find (>50000): #{Benchmark.measure { large_array.find { |x| x > 50_000 } }.real.round(4)}s"
puts "any? (>50000): #{Benchmark.measure { large_array.any? { |x| x > 50_000 } }.real.round(4)}s"
puts "all? (>0): #{Benchmark.measure { large_array.all? { |x| x > 0 } }.real.round(4)}s"
puts "none? (<0): #{Benchmark.measure { large_array.none? { |x| x < 0 } }.real.round(4)}s"

puts "\nSESSION28-OK"
