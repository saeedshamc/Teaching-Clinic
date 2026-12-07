# پروژهٔ جلسه ۳ — Hello World Script Solution
#!/usr/bin/env ruby
# frozen_string_literal: true

# This script demonstrates basic Ruby concepts
puts "=== Hello World Project ==="

# User info
name = "Saeed"
age = 30
puts "Name: #{name}"
puts "Age: #{age}"

# Output methods
puts "Using puts"
print "Using print"
puts " (same line)"
p "Using p for inspection"

# Array demo
languages = ["Ruby", "Python", "JavaScript"]
puts "\nLanguages:"
languages.each_with_index do |lang, i|
  puts "  #{i + 1}. #{lang}"
end

# Hash demo
person = {
  name: name,
  age: age,
  skills: languages
}
puts "\nPerson info:"
person.each do |key, value|
  puts "  #{key}: #{value}"
end

# Simple calculation
puts "\nCalculation:"
puts "  10 + 5 = #{10 + 5}"
puts "  10 / 3 = #{10 / 3} (integer)"
puts "  10.0 / 3 = #{10.0 / 3} (float)"

puts "\nPROJECT-COMPLETE"
