# پروژهٔ جلسه ۱۶ — Error Handler Solution
puts "=== Error Handler ==="

# Custom exceptions
class AppError < StandardError; end
class ValidationError < AppError
  attr_reader :field
  def initialize(field, message)
    @field = field
    super(message)
  end
end
class NotFoundError < AppError; end
class PermissionError < AppError; end

# Error handler class
class ErrorHandler
  def initialize
    @errors = []
    @log = []
  end

  def handle(&block)
    yield
  rescue ValidationError => e
    log_error("Validation", e)
    { error: "validation", field: e.field, message: e.message }
  rescue NotFoundError => e
    log_error("NotFound", e)
    { error: "not_found", message: e.message }
  rescue PermissionError => e
    log_error("Permission", e)
    { error: "permission", message: e.message }
  rescue AppError => e
    log_error("App", e)
    { error: "app", message: e.message }
  rescue => e
    log_error("Unknown", e)
    { error: "unknown", message: e.message }
  end

  def log_error(type, error)
    @log << "[#{Time.now}] #{type}: #{error.message}"
    puts "  [LOG] #{type}: #{error.message}"
  end

  def stats
    puts "Total errors: #{@log.size}"
    puts "Log:"
    @log.each { |entry| puts "  #{entry}" }
  end
end

handler = ErrorHandler.new

# Test various errors
puts "Validation error:"
result = handler.handle do
  raise ValidationError.new(:email, "Invalid email format")
end
puts "  Result: #{result.inspect}"

puts "\nNot found error:"
result = handler.handle do
  raise NotFoundError, "User not found"
end
puts "  Result: #{result.inspect}"

puts "\nPermission error:"
result = handler.handle do
  raise PermissionError, "Access denied"
end
puts "  Result: #{result.inspect}"

puts "\nUnknown error:"
result = handler.handle do
  raise "Something unexpected"
end
puts "  Result: #{result.inspect}"

puts "\nSuccess case:"
result = handler.handle do
  "Success!"
end
puts "  Result: #{result.inspect}"

# Retry pattern
puts "\nRetry pattern:"
attempts = 0
begin
  attempts += 1
  puts "  Attempt #{attempts}"
  raise "Temporary failure" if attempts < 3
  puts "  Success!"
rescue => e
  retry if attempts < 3
  puts "  Failed after #{attempts} attempts"
end

handler.stats

puts "\nPROJECT-COMPLETE"
