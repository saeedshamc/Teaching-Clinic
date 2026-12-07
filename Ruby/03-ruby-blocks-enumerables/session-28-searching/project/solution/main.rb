# پروژهٔ جلسه ۲۸ — Search Engine Solution
puts "=== Search Engine ==="

# Search engine
class SearchEngine
  def initialize(collection)
    @collection = collection
  end

  def find(&block)
    @collection.find(&block)
  end

  def find_all(&block)
    @collection.select(&block)
  end

  def find_index(&block)
    @collection.find_index(&block)
  end

  def any?(&block)
    @collection.any?(&block)
  end

  def all?(&block)
    @collection.all?(&block)
  end

  def none?(&block)
    @collection.none?(&block)
  end

  def count(&block)
    @collection.count(&block)
  end

  def search(query)
    @collection.select do |item|
      item.to_s.downcase.include?(query.downcase)
    end
  end
end

# Test data
users = [
  {id: 1, name: "Alice", age: 30, role: "admin", active: true, dept: "Eng"},
  {id: 2, name: "Bob", age: 25, role: "user", active: true, dept: "Sales"},
  {id: 3, name: "Charlie", age: 35, role: "admin", active: false, dept: "Eng"},
  {id: 4, name: "Diana", age: 28, role: "user", active: true, dept: "HR"},
  {id: 5, name: "Eve", age: 32, role: "admin", active: true, dept: "Eng"}
]

engine = SearchEngine.new(users)

# Basic search
puts "Basic search:"
puts "  Find by id: #{engine.find { |u| u[:id] == 3 }.inspect}"
puts "  Find admin over 30: #{engine.find { |u| u[:role] == "admin" && u[:age] > 30 }.inspect}"
puts "  Find index of Bob: #{engine.find_index { |u| u[:name] == "Bob" }}"

# Validation
puts "\nValidation:"
puts "  Any admin: #{engine.any? { |u| u[:role] == "admin" }}"
puts "  All users have name: #{engine.all? { |u| u[:name] }}"
puts "  No inactive users: #{engine.none? { |u| !u[:active] }}"
puts "  Count active: #{engine.count { |u| u[:active] }}"

# Complex search
puts "\nComplex search:"
puts "  Active admins: #{engine.find_all { |u| u[:role] == "admin" && u[:active] }.map { |u| u[:name] }.inspect}"
puts "  Eng department: #{engine.find_all { |u| u[:dept] == "Eng" }.map { |u| u[:name] }.inspect}"
puts "  Age 25-35: #{engine.find_all { |u| u[:age] >= 25 && u[:age] <= 35 }.map { |u| u[:name] }.inspect}"

# Statistics
puts "\nStatistics:"
puts "  Total users: #{engine.count}"
puts "  Active users: #{engine.count { |u| u[:active] }}"
puts "  Inactive users: #{engine.count { |u| !u[:active] }}"
puts "  Admins: #{engine.count { |u| u[:role] == "admin" }}"
puts "  Users: #{engine.count { |u| u[:role] == "user" }}"

# Search by name
puts "\nSearch by name:"
puts "  'ali': #{engine.search("ali").map { |u| u[:name] }.inspect}"
puts "  'eng': #{engine.find_all { |u| u[:dept] == "Eng" }.map { |u| u[:name] }.inspect}"

# Performance demo
puts "\nPerformance:"
require 'benchmark'
large_users = (1..10_000).map { |i| {id: i, name: "User#{i}", age: 20 + (i % 50), active: i.even?} }
large_engine = SearchEngine.new(large_users)

puts "  find (>5000): #{Benchmark.measure { large_engine.find { |u| u[:id] > 5000 } }.real.round(4)}s"
puts "  any? (>5000): #{Benchmark.measure { large_engine.any? { |u| u[:id] > 5000 } }.real.round(4)}s"
puts "  all? active: #{Benchmark.measure { large_engine.all? { |u| u[:active] } }.real.round(4)}s"

puts "\nPROJECT-COMPLETE"
