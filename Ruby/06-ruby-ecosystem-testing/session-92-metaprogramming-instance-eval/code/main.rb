# جلسه ۹۲ — کد دمو: eval family
puts "=== eval family Demo ==="

# ۱. instance_eval — self تغییر می‌کند
class Person
  attr_accessor :name, :age

  def initialize(name, age)
    @name = name
    @age = age
  end
end

p1 = Person.new("Alice", 30)
p1.instance_eval do
  puts "self: #{self.inspect}"
  puts "@name: #{@name}"       # مستقیم به ivar دسترسی دارد
  @name = "Alicia"            # تغییر ivar از داخل
end
puts "After: #{p1.name}"

# ۲. instance_exec با آرگومان
p1.instance_exec(5) do |years|
  @age += years
  puts "New age: #{@age}"
end

# ۳. class_eval — تعریف متد روی کلاس موجود
class Animal; end

Animal.class_eval do
  def speak
    "..."
  end

  def self.create
    new
  end
end

puts Animal.new.speak
puts Animal.create.class

# ۴. module_eval روی module
module Greeter
end

Greeter.module_eval do
  def greet(name)
    "Hello, #{name}!"
  end
end

obj = Object.new
obj.extend(Greeter)
puts obj.greet("World")

# ۵. ساخت کلاس داینامیک با class_eval
class ClassFactory
  def self.create(name, &block)
    klass = Class.new do
      def initialize
        @created_at = Time.now
      end
    end
    klass.class_eval(&block) if block
    Object.const_set(name, klass)
    klass
  end
end

User = ClassFactory.create(:User) do
  attr_accessor :email

  def valid?
    email&.include?("@")
  end
end

u = User.new
u.email = "test@example.com"
puts "User valid: #{u.valid?}"

# ۶. instance_variable_get/set از بیرون
class Secret
  def initialize
    @token = "abc123"
  end
end

s = Secret.new
puts "token via get: #{s.instance_variable_get(:@token)}"
s.instance_variable_set(:@token, "xyz789")
puts "new token: #{s.instance_variable_get(:@token)}"

# ۷. class_variable روی کلاس
class Config
  @@settings = { theme: "dark" }

  def self.settings
    @@settings
  end
end

puts "Settings: #{Config.settings.inspect}"
puts "class_variable_get: #{Config.class_variable_get(:@@settings).inspect}"

# ۸. eval با string (خطرناک — فقط دمو)
x = 10
eval("x + 5")  # 15
puts "eval result: #{eval('x * 2')}"

# ۹. binding و eval
class Calculator
  def calculate(expr)
    a, b = 10, 20
    eval(expr)  # می‌تواند a و b را ببیند
  end
end

puts "calc: #{Calculator.new.calculate('a + b')}"

# ۱۰. instance_eval برای singleton method
obj2 = Object.new
obj2.instance_eval do
  def special_method
    "I am special"
  end
end
puts obj2.special_method

puts "\nSESSION92-OK"
