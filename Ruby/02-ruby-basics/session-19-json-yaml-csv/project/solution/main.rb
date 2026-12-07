# پروژهٔ جلسه ۱۹ — Data Serializer Solution
puts "=== Data Serializer ==="

require 'json'
require 'yaml'
require 'csv'

# Data serializer class
class DataSerializer
  def initialize(format)
    @format = format
  end

  def serialize(data)
    case @format
    when :json then JSON.generate(data)
    when :yaml then YAML.dump(data)
    when :csv then CSV.generate { |csv| data.each { |row| csv << row } }
    else raise ArgumentError, "Unknown format: #{@format}"
    end
  end

  def deserialize(string)
    case @format
    when :json then JSON.parse(string)
    when :yaml then YAML.safe_load(string, permitted_classes: [Symbol])
    when :csv then CSV.parse(string)
    else raise ArgumentError, "Unknown format: #{@format}"
    end
  end

  def save_file(filename, data)
    File.write(filename, serialize(data))
    puts "  Saved to #{filename}"
  end

  def load_file(filename)
    deserialize(File.read(filename))
  rescue Errno::ENOENT
    puts "  File not found: #{filename}"
    nil
  end
end

# Test with different formats
puts "JSON:"
json_serializer = DataSerializer.new(:json)
data = { name: "Alice", age: 30, city: "Tehran" }
serialized = json_serializer.serialize(data)
puts "  Serialized: #{serialized}"
deserialized = json_serializer.deserialize(serialized)
puts "  Deserialized: #{deserialized.inspect}"

puts "\nYAML:"
yaml_serializer = DataSerializer.new(:yaml)
serialized = yaml_serializer.serialize(data)
puts "  Serialized:"
puts serialized
deserialized = yaml_serializer.deserialize(serialized)
puts "  Deserialized: #{deserialized.inspect}"

puts "\nCSV:"
csv_serializer = DataSerializer.new(:csv)
csv_data = [["name", "age", "city"], ["Alice", "30", "Tehran"], ["Bob", "25", "Isfahan"]]
serialized = csv_serializer.serialize(csv_data)
puts "  Serialized:"
puts serialized
deserialized = csv_serializer.deserialize(serialized)
puts "  Deserialized: #{deserialized.inspect}"

# File operations
puts "\nFile operations:"
json_serializer.save_file("test.json", data)
loaded = json_serializer.load_file("test.json")
puts "  Loaded from file: #{loaded.inspect}"

# Error handling
puts "\nError handling:"
begin
  json_serializer.deserialize("invalid json")
rescue JSON::ParserError => e
  puts "  JSON error: #{e.message}"
end

begin
  yaml_serializer.deserialize("invalid: yaml: [")
rescue Psych::SyntaxError => e
  puts "  YAML error: #{e.message}"
end

# Cleanup
File.delete("test.json") if File.exist?("test.json")

puts "\nPROJECT-COMPLETE"
