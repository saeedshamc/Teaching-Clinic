# جلسه ۸ — Hashes Demo
puts "=== Hashes Demo ==="

# Construction
puts "\n--- Construction ---"
hash = { "name" => "Alice", "age" => 30 }
hash2 = { name: "Alice", age: 30 }
puts "String keys: #{hash.inspect}"
puts "Symbol keys: #{hash2.inspect}"

puts "Hash.new: #{Hash.new.inspect}"
puts "Hash.new(0): #{Hash.new(0).inspect}"

# Default block
counter = Hash.new { |h, k| h[k] = 0 }
counter[:a] += 1
counter[:b] += 2
counter[:a] += 3
puts "Counter: #{counter.inspect}"

# Access
puts "\n--- Access ---"
hash = { name: "Alice", age: 30, city: "Tehran" }
puts "hash[:name]: #{hash[:name]}"
puts "hash['name']: #{hash['name'].inspect}"
puts "hash.fetch(:name): #{hash.fetch(:name)}"
puts "hash.fetch(:x, 'default'): #{hash.fetch(:x, 'default')}"

# Modify
puts "\n--- Modify ---"
hash[:name] = "Bob"
hash[:email] = "bob@example.com"
puts "After modify: #{hash.inspect}"
hash.delete(:age)
puts "After delete(:age): #{hash.inspect}"

# Iteration
puts "\n--- Iteration ---"
hash = { name: "Alice", age: 30, city: "Tehran" }
puts "each:"
hash.each { |k, v| puts "  #{k}: #{v}" }
puts "keys: #{hash.keys.inspect}"
puts "values: #{hash.values.inspect}"
puts "map: #{hash.map { |k, v| "#{k}=#{v}" }.inspect}"

# Select/Reject
puts "\n--- Select/Reject ---"
puts "select Integer values: #{hash.select { |k, v| v.is_a?(Integer) }.inspect}"
puts "reject :city: #{hash.reject { |k, v| k == :city }.inspect}"

# Hash operations
puts "\n--- Operations ---"
h1 = { a: 1, b: 2 }
h2 = { b: 3, c: 4 }
puts "merge: #{h1.merge(h2).inspect}"
puts "merge!: #{h1.merge!(h2).inspect}"
puts "invert: #{h1.invert.inspect}"
puts "to_a: #{h1.to_a.inspect}"

# Default values
puts "\n--- Default Values ---"
counting = Hash.new(0)
counting[:x] += 5
puts "counting[:x]: #{counting[:x]}"
puts "counting[:y]: #{counting[:y]}"  # still 0

list_hash = Hash.new { |h, k| h[k] = [] }
list_hash[:items] << "first"
list_hash[:items] << "second"
puts "list_hash: #{list_hash.inspect}"

# compare_by_identity
puts "\n--- compare_by_identity ---"
key1 = "name"
key2 = "name".dup

normal = {}
normal[key1] = "Alice"
normal[key2] = "Bob"
puts "Normal hash size: #{normal.size}"  # 1 (same value)

identity = {}.compare_by_identity
identity[key1] = "Alice"
identity[key2] = "Bob"
puts "Identity hash size: #{identity.size}"  # 2 (different objects)

# Nested hashes
puts "\n--- Nested Hashes ---"
user = {
  name: "Alice",
  address: {
    city: "Tehran",
    zip: "12345"
  }
}
puts "user[:address][:city]: #{user[:address][:city]}"
puts "user.dig(:address, :city): #{user.dig(:address, :city)}"

# Sorting
puts "\n--- Sorting ---"
hash = { b: 2, a: 1, c: 3 }
puts "sort: #{hash.sort.inspect}"
puts "sort_by value: #{hash.sort_by { |k, v| v }.inspect}"
puts "sort_by -value: #{hash.sort_by { |k, v| -v }.inspect}"
puts "sort.to_h: #{hash.sort.to_h.inspect}"

# Struct comparison
puts "\n--- Struct vs Hash ---"
User = Struct.new(:name, :age)
u1 = User.new("Alice", 30)
u2 = User.new("Alice", 30)
puts "Struct equality: #{u1 == u2}"
puts "Struct access: #{u1.name}, #{u1[:name]}"

puts "\nSESSION08-OK"
