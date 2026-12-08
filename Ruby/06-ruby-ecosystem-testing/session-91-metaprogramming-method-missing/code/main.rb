# جلسه ۹۱ — کد دمو: method_missing
puts "=== method_missing Demo ==="

# ۱. method_missing پایه
class Anything
  def method_missing(name, *args, &block)
    "dynamic: #{name} with #{args.inspect}"
  end

  def respond_to_missing?(name, include_private = false)
    true
  end
end

a = Anything.new
puts a.anything_goes("hello", 42)
puts "respond_to anything_goes: #{a.respond_to?(:anything_goes)}"

# ۲. name-based dispatch
class ApiClient
  def method_missing(name, *args)
    parts = name.to_s.split("_")
    if parts[0] == "get" && parts.length > 1
      resource = parts[1..].join("_")
      "GET /api/#{resource}?#{args.first.inspect}"
    elsif parts[0] == "post" && parts.length > 1
      resource = parts[1..].join("_")
      "POST /api/#{resource} body=#{args.first.inspect}"
    else
      super
    end
  end

  def respond_to_missing?(name, include_private = false)
    parts = name.to_s.split("_")
    %w[get post].include?(parts[0]) && parts.length > 1 || super
  end
end

client = ApiClient.new
puts client.get_users
puts client.get_posts({ page: 1 })
puts client.post_users({ name: "Ali" })
puts "respond_to get_users: #{client.respond_to?(:get_users)}"
puts "respond_to delete_users: #{client.respond_to?(:delete_users)}"

# ۳. Decorator با method_missing
class LoggingDecorator
  def initialize(target, logger)
    @target = target
    @logger = logger
  end

  def method_missing(name, *args, &block)
    @logger << "→ #{name}(#{args.map(&:inspect).join(', ')})"
    result = @target.send(name, *args, &block)
    @logger << "← #{result.inspect}"
    result
  end

  def respond_to_missing?(name, include_private = false)
    @target.respond_to?(name) || super
  end

  def logger
    @logger
  end
end

logs = []
calculator = LoggingDecorator.new(Object.new.extend(Enumerable), logs)
# better example:
class Calculator
  def add(a, b); a + b; end
  def multiply(a, b); a * b; end
end

calc = LoggingDecorator.new(Calculator.new, logs)
puts calc.add(5, 3)
puts calc.multiply(4, 2)
puts "Logs:"
logs.each { |l| puts "  #{l}" }

# ۴. super chain
class Base
  def method_missing(name, *args)
    "Base handled: #{name}"
  end
end

class Middle < Base
  def method_missing(name, *args)
    if name.to_s.start_with?("mid_")
      "Middle handled: #{name}"
    else
      super
    end
  end
end

class Top < Middle
  def method_missing(name, *args)
    if name.to_s.start_with?("top_")
      "Top handled: #{name}"
    else
      super
    end
  end
end

t = Top.new
puts t.top_something
puts t.mid_something
puts t.other_thing

# ۵. respond_to_missing? با include_private
class SmartObject
  def method_missing(name, *args)
    "handled #{name}"
  end

  def respond_to_missing?(name, include_private = false)
    name.to_s.start_with?("smart_") || super
  end
end

s = SmartObject.new
puts s.respond_to?(:smart_thing)   # true
puts s.respond_to?(:other_thing)    # false
puts s.smart_thing

# ۶. BasicObject — بدون Kernel
basic = BasicObject.new
# basic puts "hi"  # خطا — puts در Kernel است
basic.instance_eval do
  @message = "BasicObject works"
end
puts basic.instance_eval { @message }

puts "\nSESSION91-OK"
