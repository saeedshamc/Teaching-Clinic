# جلسه ۳۰ — Sorting Methods Demo
puts "=== Sorting Methods ==="

# Basic sort
puts "\n--- Basic sort ---"
puts "sort: #{[3, 1, 4, 1, 5, 9, 2, 6].sort.inspect}"
puts "sort reverse: #{[3, 1, 4, 1, 5, 9, 2, 6].sort.reverse.inspect}"

# sort with block
puts "\n--- sort with block ---"
puts "sort by length: #{["banana", "apple", "cherry"].sort { |a, b| a.length <=> b.length }.inspect}"

# sort_by
puts "\n--- sort_by ---"
puts "sort_by length: #{["banana", "apple", "cherry"].sort_by(&:length).inspect}"

users = [
  {name: "Alice", age: 30, salary: 100000},
  {name: "Bob", age: 25, salary: 80000},
  {name: "Charlie", age: 35, salary: 120000}
]

puts "sort_by age: #{users.sort_by { |u| u[:age] }.map { |u| "#{u[:name]}(#{u[:age]})" }.inspect}"
puts "sort_by -salary: #{users.sort_by { |u| -u[:salary] }.map { |u| "#{u[:name]}(#{u[:salary]})" }.inspect}"
puts "sort_by [age, name]: #{users.sort_by { |u| [u[:age], u[:name]] }.map { |u| u[:name] }.inspect}"

# min_by/max_by
puts "\n--- min_by/max_by ---"
puts "min_by: #{[3, 1, 4, 1, 5].min_by { |x| x }}"
puts "max_by: #{[3, 1, 4, 1, 5].max_by { |x| x }}"
puts "min_by -x: #{[3, 1, 4, 1, 5].min_by { |x| -x }}"
puts "max_by -x: #{[3, 1, 4, 1, 5].max_by { |x| -x }}"

puts "youngest: #{users.min_by { |u| u[:age] }[:name]}"
puts "oldest: #{users.max_by { |u| u[:age] }[:name]}"
puts "highest paid: #{users.max_by { |u| u[:salary] }[:name]}"
puts "lowest paid: #{users.min_by { |u| u[:salary] }[:name]}"

# minmax_by
puts "\n--- minmax_by ---"
min, max = [3, 1, 4, 1, 5].minmax_by { |x| x }
puts "minmax_by: min=#{min}, max=#{max}"

youngest, oldest = users.minmax_by { |u| u[:age] }
puts "youngest: #{youngest[:name]}, oldest: #{oldest[:name]}"

# sort_with_index
puts "\n--- sort_with_index ---"
result = ["banana", "apple", "cherry"].each_with_index.to_a.sort { |a, b| a[0] <=> b[0] }
puts "sort_with_index: #{result.inspect}"

# Custom comparator
puts "\n--- Custom Comparator ---"
class UserComparator
  include Comparable

  attr_reader :name, :age

  def initialize(name, age)
    @name = name
    @age = age
  end

  def <=>(other)
    age <=> other.age
  end
end

comp_users = [
  UserComparator.new("Alice", 30),
  UserComparator.new("Bob", 25),
  UserComparator.new("Charlie", 35)
]
puts "Comparable sort: #{comp_users.sort.map { |u| "#{u.name}(#{u.age})" }.inspect}"

# Practical patterns
puts "\n--- Practical Patterns ---"
# Sort users by multiple criteria
users2 = [
  {name: "Alice", dept: "Eng", salary: 100000},
  {name: "Bob", dept: "Sales", salary: 80000},
  {name: "Charlie", dept: "Eng", salary: 120000},
  {name: "Diana", dept: "HR", salary: 90000}
]

sorted = users2.sort_by { |u| [u[:dept], -u[:salary]] }
puts "Sort by dept, -salary: #{sorted.map { |u| "#{u[:name]}(#{u[:dept]},#{u[:salary]})" }.inspect}"

# Top 3 highest paid
top_3 = users2.sort_by { |u| -u[:salary] }.first(3)
puts "Top 3: #{top_3.map { |u| u[:name] }.inspect}"

# Group and sort
grouped = users2.group_by { |u| u[:dept] }.transform_values do |group|
  group.sort_by { |u| -u[:salary] }
end
puts "Grouped and sorted: #{grouped.inspect}"

# Performance demo
puts "\n--- Performance ---"
require 'benchmark'
large_array = (1..10_000).to_a.shuffle

puts "sort: #{Benchmark.measure { large_array.sort }.real.round(4)}s"
puts "sort_by abs: #{Benchmark.measure { large_array.sort_by(&:abs) }.real.round(4)}s"
puts "sort with block: #{Benchmark.measure { large_array.sort { |a, b| a.abs <=> b.abs } }.real.round(4)}s"

puts "\nSESSION30-OK"
