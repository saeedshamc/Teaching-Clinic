# جلسه ۱۶ — Exceptions Demo
puts "=== Exceptions Demo ==="

# Basic raise/rescue
puts "\n--- Basic raise/rescue ---"
begin
  1 / 0
rescue ZeroDivisionError => e
  puts "ZeroDivisionError: #{e.message}"
end

begin
  raise "Custom error"
rescue => e
  puts "RuntimeError: #{e.message}"
end

begin
  raise ArgumentError, "Invalid argument"
rescue ArgumentError => e
  puts "ArgumentError: #{e.message}"
end

# Multiple rescue
puts "\n--- Multiple rescue ---"
begin
  raise TypeError, "Type mismatch"
rescue ArgumentError => e
  puts "ArgumentError"
rescue TypeError => e
  puts "TypeError: #{e.message}"
rescue => e
  puts "Other: #{e.message}"
end

# begin/ensure
puts "\n--- begin/ensure ---"
def with_ensure
  puts "  Start"
  begin
    raise "Error in middle"
  ensure
    puts "  Ensure block runs"
  end
end

begin
  with_ensure
rescue => e
  puts "  Rescued: #{e.message}"
end

# Custom exceptions
puts "\n--- Custom Exceptions ---"
class ValidationError < StandardError
  attr_reader :field, :value

  def initialize(field, value, message = nil)
    @field = field
    @value = value
    super(message || "Validation failed for #{field}")
  end
end

class NotFoundError < StandardError
  def initialize(resource)
    super("#{resource} not found")
  end
end

begin
  raise ValidationError.new(:email, "invalid", "Email format invalid")
rescue ValidationError => e
  puts "ValidationError: #{e.message}"
  puts "  Field: #{e.field}"
  puts "  Value: #{e.value}"
end

begin
  raise NotFoundError.new("User")
rescue NotFoundError => e
  puts "NotFoundError: #{e.message}"
end

# Exception info
puts "\n--- Exception Info ---"
begin
  1 / 0
rescue => e
  puts "Class: #{e.class}"
  puts "Message: #{e.message}"
  puts "Backtrace first 3:"
  puts e.backtrace.first(3)
end

# Retry
puts "\n--- Retry ---"
attempts = 0
begin
  attempts += 1
  puts "Attempt #{attempts}"
  raise "Temporary failure" if attempts < 3
  puts "Success!"
rescue => e
  retry if attempts < 3
  puts "Failed after #{attempts} attempts"
end

# Rescue modifier
puts "\n--- Rescue Modifier ---"
result = 1 / 0 rescue "default"
puts "1/0 rescue: #{result}"

# Catch/throw
puts "\n--- Catch/Throw ---"
def find_user(id)
  catch(:not_found) do
    [{id: 1, name: "Alice"}, {id: 2, name: "Bob"}].each do |user|
      return user if user[:id] == id
    end
    throw :not_found
  end
  nil
end

puts "find_user(1): #{find_user(1).inspect}"
puts "find_user(3): #{find_user(3).inspect}"

# Ensure with file
puts "\n--- Ensure with File ---"
def process_file
  file = File.open("temp.txt", "w")
  begin
    file.puts "Hello"
    puts "  File written"
  ensure
    file.close
    puts "  File closed"
  end
end

process_file
File.delete("temp.txt") if File.exist?("temp.txt")

puts "\nSESSION16-OK"
