# پروژهٔ جلسه ۱۲ — Method Library Solution
puts "=== Method Library ==="

# Method library with various signatures
class MethodLibrary
  # Basic methods
  def greet(name)
    "Hello, #{name}!"
  end

  def greet_with_greeting(name, greeting = "Hello")
    "#{greeting}, #{name}!"
  end

  # Splat
  def sum(*numbers)
    numbers.sum
  end

  def average(*numbers)
    numbers.sum.to_f / numbers.size
  end

  # Keyword arguments
  def create_user(name:, email:, age: nil, **options)
    user = { name: name, email: email }
    user[:age] = age if age
    user.merge!(options)
  end

  # Blocks and yield
  def with_timing
    start = Time.now
    result = yield
    duration = Time.now - start
    puts "  Took #{duration.round(4)}s"
    result
  end

  def each_with_index(collection)
    collection.each_with_index do |item, index|
      yield item, index
    end
  end

  # Method visibility demo
  def public_info
    "Public method"
  end

  protected

  def protected_helper
    "Protected helper"
  end

  private

  def private_helper
    "Private helper"
  end
end

lib = MethodLibrary.new

puts "Basic methods:"
puts "  #{lib.greet("Alice")}"
puts "  #{lib.greet_with_greeting("Bob", "Hi")}"
puts "  #{lib.greet_with_greeting("Charlie")}"

puts "\nSplat methods:"
puts "  sum(1,2,3,4,5): #{lib.sum(1, 2, 3, 4, 5)}"
puts "  average(10,20,30): #{lib.average(10, 20, 30)}"

puts "\nKeyword arguments:"
user = lib.create_user(name: "Alice", email: "alice@example.com", age: 30, city: "Tehran")
puts "  User: #{user.inspect}"

puts "\nBlocks and yield:"
result = lib.with_timing do
  sleep(0.1)
  "Done"
end
puts "  Result: #{result}"

puts "\nEach with index:"
lib.each_with_index(["a", "b", "c"]) do |item, index|
  puts "  #{index}: #{item}"
end

puts "\nMethod visibility:"
puts "  public: #{lib.public_info}"
puts "  private via send: #{lib.send(:private_helper)}"

puts "\nPROJECT-COMPLETE"
