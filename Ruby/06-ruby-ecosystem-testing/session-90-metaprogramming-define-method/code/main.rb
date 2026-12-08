# جلسه ۹۰ — کد دمو: define_method
puts "=== define_method Demo ==="

# ۱. ساخت متد داینامیک از روی لیست
class StatusChecker
  %i[active pending archived].each do |state|
    define_method("#{state}?") do
      status == state
    end
  end

  attr_accessor :status
end

item = StatusChecker.new
item.status = :active
puts "active?: #{item.active?}"
puts "pending?: #{item.pending?}"

# ۲. closure روی متغیر بیرونی
class Multiplier
  def self.make_multiplier(factor)
    define_method(:multiply) do |x|
      x * factor  # factor از closure می‌آید
    end
  end
end

double = Class.new(Multiplier)
double.make_multiplier(2)
triple = Class.new(Multiplier)
triple.make_multiplier(3)

puts "double.multiply(5): #{double.new.multiply(5)}"
puts "triple.multiply(5): #{triple.new.multiply(5)}"

# ۳. متد داینامیک با پارامترهای مختلف
class EventEmitter
  def self.on_event(event_name, &handler)
    define_method("on_#{event_name}") do |*args|
      instance_exec(*args, &handler)
    end
  end

  def initialize
    @log = []
  end

  attr_reader :log
end

EventEmitter.on_event(:click) { |x, y| @log << "clicked at #{x},#{y}" }
emitter = EventEmitter.new
emitter.on_click(10, 20)
puts "Log: #{emitter.log.inspect}"

# ۴. method_added hook
class Hooked
  def self.method_added(name)
    puts "  → method_added: #{name}"
  end

  def first_method; end
  def second_method; end
end

# ۵. مقایسه def و define_method
class CompareDemo
  def regular_method
    "regular"
  end

  define_method(:dynamic_method) do
    "dynamic"
  end
end

puts "regular: #{CompareDemo.new.regular_method}"
puts "dynamic: #{CompareDemo.new.dynamic_method}"

# ۶. private با define_method
class WithPrivate
  define_method(:secret) { "shhh" }
  private :secret

  def reveal
    secret  # callable از داخل
  end
end

puts "reveal: #{WithPrivate.new.reveal}"
puts "respond_to secret: #{WithPrivate.new.respond_to?(:secret)}"

# ۷. attribute-like helpers
class Model
  FIELDS = %i[name email age].freeze

  FIELDS.each do |field|
    define_method(field) { instance_variable_get("@#{field}") }
    define_method("#{field}=") { |v| instance_variable_set("@#{field}", v) }
  end
end

m = Model.new
m.name = "Ali"
m.email = "ali@test.com"
puts "name: #{m.name}, email: #{m.email}"

# ۸. DSL validation
class Validatable
  def self.rule(name, &check)
    define_method("check_#{name}") do
      check.call(self)
    end
  end

  rule(:has_name) { |obj| !obj.name.nil? && !obj.name.empty? }

  attr_accessor :name
end

v = Validatable.new
v.name = "Test"
puts "check_has_name: #{v.check_has_name}"
v.name = ""
puts "check_has_name (empty): #{v.check_has_name}"

puts "\nSESSION90-OK"
