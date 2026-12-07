# پروژهٔ جلسه ۳۰ — Sorting Engine Solution
puts "=== Sorting Engine ==="

# Sorting engine
class SortingEngine
  def self.sort_by(collection, &block)
    collection.sort_by(&block)
  end

  def self.sort_with_block(collection, &block)
    collection.sort(&block)
  end

  def self.min_by(collection, &block)
    collection.min_by(&block)
  end

  def self.max_by(collection, &block)
    collection.max_by(&block)
  end

  def self.minmax_by(collection, &block)
    collection.minmax_by(&block)
  end

  def self.top_n(collection, n, &block)
    collection.sort_by(&block).last(n).reverse
  end

  def self.bottom_n(collection, n, &block)
    collection.sort_by(&block).first(n)
  end
end

# Test data
users = [
  {name: "Alice", dept: "Eng", salary: 100000, age: 30},
  {name: "Bob", dept: "Sales", salary: 80000, age: 25},
  {name: "Charlie", dept: "Eng", salary: 120000, age: 35},
  {name: "Diana", dept: "HR", salary: 90000, age: 28},
  {name: "Eve", dept: "Eng", salary: 110000, age: 32}
]

# Sort by salary
puts "Sort by salary:"
sorted = SortingEngine.sort_by(users) { |u| u[:salary] }
puts "  #{sorted.map { |u| "#{u[:name]}(#{u[:salary]})" }.inspect}"

# Sort by department, then salary descending
puts "\nSort by dept, -salary:"
sorted = SortingEngine.sort_by(users) { |u| [u[:dept], -u[:salary]] }
puts "  #{sorted.map { |u| "#{u[:name]}(#{u[:dept]},#{u[:salary]})" }.inspect}"

# Find extremes
puts "\nFind extremes:"
puts "  Highest paid: #{SortingEngine.max_by(users) { |u| u[:salary] }[:name]}"
puts "  Lowest paid: #{SortingEngine.min_by(users) { |u| u[:salary] }[:name]}"
puts "  Youngest: #{SortingEngine.min_by(users) { |u| u[:age] }[:name]}"
puts "  Oldest: #{SortingEngine.max_by(users) { |u| u[:age] }[:name]}"

# Minmax
puts "\nMinmax:"
youngest, oldest = SortingEngine.minmax_by(users) { |u| u[:age] }
puts "  Youngest: #{youngest[:name]}, Oldest: #{oldest[:name]}"

lowest, highest = SortingEngine.minmax_by(users) { |u| u[:salary] }
puts "  Lowest paid: #{lowest[:name]}, Highest paid: #{highest[:name]}"

# Top N
puts "\nTop N:"
puts "  Top 3 highest paid: #{SortingEngine.top_n(users, 3) { |u| u[:salary] }.map { |u| u[:name] }.inspect}"
puts "  Bottom 3 lowest paid: #{SortingEngine.bottom_n(users, 3) { |u| u[:salary] }.map { |u| u[:name] }.inspect}"

# Group and sort
puts "\nGroup and sort:"
grouped = users.group_by { |u| u[:dept] }.transform_values do |group|
  group.sort_by { |u| -u[:salary] }
end
puts "  #{grouped.inspect}"

# Performance demo
puts "\nPerformance:"
require 'benchmark'
large_array = (1..10_000).to_a.shuffle

puts "  sort_by abs: #{Benchmark.measure { large_array.sort_by(&:abs) }.real.round(4)}s"
puts "  sort with block: #{Benchmark.measure { large_array.sort { |a, b| a.abs <=> b.abs } }.real.round(4)}s"
puts "  min_by: #{Benchmark.measure { large_array.min_by(&:abs) }.real.round(4)}s"
puts "  max_by: #{Benchmark.measure { large_array.max_by(&:abs) }.real.round(4)}s"

puts "\nPROJECT-COMPLETE"
