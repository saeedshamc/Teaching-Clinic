# جلسه ۱۹ — JSON/YAML/CSV Demo
puts "=== JSON/YAML/CSV Demo ==="

# JSON
puts "\n--- JSON ---"
require 'json'

data = '{"name": "Alice", "age": 30}'
parsed = JSON.parse(data)
puts "Parsed: #{parsed.inspect}"

parsed_symbols = JSON.parse(data, symbolize_names: true)
puts "Parsed with symbols: #{parsed_symbols.inspect}"

hash = { name: "Alice", age: 30 }
json = JSON.generate(hash)
puts "Generated: #{json}"

pretty = JSON.pretty_generate(hash)
puts "Pretty:"
puts pretty

# JSON array
json_array = '[1, 2, 3, {"a": 4}]'
parsed_array = JSON.parse(json_array)
puts "Array: #{parsed_array.inspect}"

# YAML
puts "\n--- YAML ---"
require 'yaml'

yaml = <<~YAML
  name: Alice
  age: 30
  city: Tehran
YAML

parsed_yaml = YAML.load(yaml)
puts "Parsed YAML: #{parsed_yaml.inspect}"

hash_yaml = { name: "Alice", age: 30 }
yaml_dump = YAML.dump(hash_yaml)
puts "YAML dump:"
puts yaml_dump

# Safe load
yaml_safe = YAML.dump({ name: :alice, age: 30 })
puts "YAML with symbol: #{yaml_safe}"
parsed_safe = YAML.safe_load(yaml_safe, permitted_classes: [Symbol])
puts "Safe loaded: #{parsed_safe.inspect}"

# CSV
puts "\n--- CSV ---"
require 'csv'

csv_string = "name,age,city\nAlice,30,Tehran\nBob,25,Isfahan"
parsed_csv = CSV.parse(csv_string)
puts "Parsed CSV: #{parsed_csv.inspect}"

parsed_csv_headers = CSV.parse(csv_string, headers: true)
parsed_csv_headers.each do |row|
  puts "  #{row['name']}, #{row['age']}, #{row['city']}"
end

# CSV write
CSV.open("test.csv", "w") do |csv|
  csv << ["name", "age", "city"]
  csv << ["Alice", 30, "Tehran"]
  csv << ["Bob", 25, "Isfahan"]
end

puts "CSV written:"
puts File.read("test.csv")

# CSV generate
csv_gen = CSV.generate do |csv|
  csv << ["name", "age", "city"]
  csv << ["Charlie", 35, "Shiraz"]
end
puts "Generated CSV:"
puts csv_gen

# Error handling
puts "\n--- Error Handling ---"
begin
  JSON.parse("invalid json")
rescue JSON::ParserError => e
  puts "JSON error: #{e.message}"
end

begin
  YAML.load("invalid: yaml: [")
rescue Psych::SyntaxError => e
  puts "YAML error: #{e.message}"
end

begin
  CSV.parse("unclosed,quote")
rescue CSV::MalformedCSVError => e
  puts "CSV error: #{e.message}"
end

# Cleanup
File.delete("test.csv") if File.exist?("test.csv")

puts "\nSESSION19-OK"
