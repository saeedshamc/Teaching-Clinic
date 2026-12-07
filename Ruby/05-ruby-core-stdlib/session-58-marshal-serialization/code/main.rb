# جلسه ۵۸ — Marshal و serialization Demo
puts "=== Marshal و serialization ==="

# Marshal basics
puts "\n--- Marshal Basics ---"
data = { name: "John", age: 30, city: "Tehran" }
serialized = Marshal.dump(data)
puts "serialized length: #{serialized.length}"
puts "serialized class: #{serialized.class}"

restored = Marshal.load(serialized)
puts "restored: #{restored.inspect}"
puts "name: #{restored[:name]}"
puts "age: #{restored[:age]}"

# serialize to file
File.open("data.marshal", "wb") do |f|
  Marshal.dump(data, f)
end
puts "saved to file"

data = File.open("data.marshal", "rb") do |f|
  Marshal.load(f)
end
puts "loaded from file: #{data.inspect}"

# What can be marshaled
puts "\n--- What Can Be Marshaled ---"
# Can marshal:
puts "Numbers: #{Marshal.load(Marshal.dump(42))}"
puts "Strings: #{Marshal.load(Marshal.dump("hello"))}"
puts "Arrays: #{Marshal.load(Marshal.dump([1, 2, 3])).inspect}"
puts "Hashes: #{Marshal.load(Marshal.dump({a: 1})).inspect}"
puts "Symbols: #{Marshal.load(Marshal.dump(:symbol)).inspect}"
puts "Booleans: #{Marshal.load(Marshal.dump(true))}"
puts "nil: #{Marshal.load(Marshal.dump(nil)).inspect}"

# Cannot marshal:
begin
  Marshal.dump(-> {})
  puts "Proc: marshaled (unexpected)"
rescue TypeError => e
  puts "Proc: cannot marshal (#{e.message})"
end

# Custom marshal_dump و marshal_load
puts "\n--- Custom marshal_dump و marshal_load ---"
class Person
  attr_reader :name, :age, :email

  def initialize(name, age, email)
    @name = name
    @age = age
    @email = email
  end

  def marshal_dump
    [@name, @age]  # exclude email
  end

  def marshal_load(data)
    @name, @age = data
    @email = "unknown@example.com"
  end
end

person = Person.new("John", 30, "john@example.com")
serialized = Marshal.dump(person)
restored = Marshal.load(serialized)
puts "name: #{restored.name}"
puts "age: #{restored.age}"
puts "email: #{restored.email}"

# Marshal security
puts "\n--- Marshal Security ---"
puts "WARNING: Marshal.load can execute arbitrary code!"
puts "Never load untrusted data with Marshal.load"

# Safe alternatives
puts "\n--- Safe Alternatives ---"
require 'json'
data = { name: "John", age: 30 }
json = JSON.generate(data)
puts "JSON: #{json}"
restored = JSON.parse(json)
puts "JSON restored: #{restored.inspect}"

require 'yaml'
yaml = YAML.dump(data)
puts "YAML:\n#{yaml}"
restored = YAML.safe_load(yaml, permitted_classes: [Symbol])
puts "YAML restored: #{restored.inspect}"

# Caching
puts "\n--- Caching ---"
class Cache
  def initialize
    @store = {}
  end

  def get(key)
    data = @store[key]
    return nil unless data

    Marshal.load(data)
  end

  def set(key, value)
    @store[key] = Marshal.dump(value)
  end

  def delete(key)
    @store.delete(key)
  end
end

cache = Cache.new
cache.set("user:123", { name: "John", age: 30 })
puts "cached: #{cache.get("user:123").inspect}"
cache.set("user:456", { name: "Mary", age: 25 })
puts "cached: #{cache.get("user:456").inspect}"

puts "\nSESSION58-OK"
