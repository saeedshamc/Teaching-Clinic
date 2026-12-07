# پروژهٔ جلسه ۳۲ — Iteration Framework Solution
puts "=== Iteration Framework ==="

# Iteration framework
class IterationFramework
  def self.with_index(collection, &block)
    collection.each_with_index(&block)
  end

  def self.with_object(collection, object, &block)
    collection.each_with_object(object, &block)
  end

  def self.build_hash(collection, key_method, value_method)
    collection.each_with_object({}) do |item, hash|
      hash[key_method.call(item)] = value_method.call(item)
    end
  end

  def self.group_by_index(collection, &block)
    collection.each_with_index.each_with_object(Hash.new { |h, k| h[k] = [] }) do |(item, i), hash|
      key = block.call(item, i)
      hash[key] << item
    end
  end

  def self.transform_with_index(collection, &block)
    collection.each_with_index.map(&block)
  end
end

# Test data
users = [
  {name: "Alice", age: 30, dept: "Eng"},
  {name: "Bob", age: 25, dept: "Sales"},
  {name: "Charlie", age: 35, dept: "Eng"},
  {name: "Diana", age: 28, dept: "HR"}
]

# each_with_index
puts "each_with_index:"
IterationFramework.with_index(users) do |user, i|
  puts "  #{i}: #{user[:name]} (#{user[:age]})"
end

# each_with_object for building hash
puts "\neach_with_object for hash:"
name_to_age = IterationFramework.build_hash(users, ->(u) { u[:name] }, ->(u) { u[:age] })
puts "  #{name_to_age.inspect}"

# Group by department
puts "\nGroup by department:"
grouped = IterationFramework.group_by_index(users) { |u, i| u[:dept] }
puts "  #{grouped.keys.inspect}"
grouped.each do |dept, members|
  puts "    #{dept}: #{members.map { |u| u[:name] }.join(", ")}"
end

# Transform with index
puts "\nTransform with index:"
result = IterationFramework.transform_with_index(users) do |user, i|
  "#{i}: #{user[:name]}"
end
puts "  #{result.inspect}"

# Complex accumulation
puts "\nComplex accumulation:"
stats = users.each_with_object({count: 0, total_age: 0, depts: Hash.new(0)}) do |user, acc|
  acc[:count] += 1
  acc[:total_age] += user[:age]
  acc[:depts][user[:dept]] += 1
end
puts "  Stats: #{stats.inspect}"
puts "  Average age: #{stats[:total_age].to_f / stats[:count]}"

# Performance demo
puts "\nPerformance:"
require 'benchmark'
large_array = (1..10_000).to_a

puts "  map+select: #{Benchmark.measure { large_array.map { |x| x * 2 }.select(&:even?) }.real.round(4)}s"
puts "  each_with_object: #{Benchmark.measure { large_array.each_with_object([]) { |x, acc| doubled = x * 2; acc << doubled if doubled.even? } }.real.round(4)}s"
puts "  each_with_index: #{Benchmark.measure { large_array.each_with_index { |x, i| } }.real.round(4)}s"

puts "\nPROJECT-COMPLETE"
