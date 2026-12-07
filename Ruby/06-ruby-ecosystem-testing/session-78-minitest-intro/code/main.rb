# جلسه ۷۸ — Minitest Demo
# این فایل همزمان یک کلاس و تست‌هایش را در یک فایل اجرا می‌کند

puts "=== Minitest Demo ==="

# کلاس تحت تست
class Calculator
  def add(a, b) = a + b
  def subtract(a, b) = a - b
  def multiply(a, b) = a * b

  def divide(a, b)
    raise ArgumentError, "Division by zero" if b == 0
    a.to_f / b
  end
end

puts "Calculator class defined"
puts "add(2,3) = #{Calculator.new.add(2, 3)}"

# اجرای تست‌ها در subprocess تا minitest/autorun درست کار کند
require 'fileutils'
test_dir = File.join(Dir.pwd, "tmp_test")
FileUtils.mkdir_p(test_dir)

test_code = <<~RUBY
  require 'minitest/autorun'

  class Calculator
    def add(a, b) = a + b
    def subtract(a, b) = a - b
    def multiply(a, b) = a * b
    def divide(a, b)
      raise ArgumentError, "Division by zero" if b == 0
      a.to_f / b
    end
  end

  class CalculatorTest < Minitest::Test
    def setup
      @calc = Calculator.new
    end

    def test_addition
      assert_equal 5, @calc.add(2, 3)
    end

    def test_subtraction
      assert_equal 2, @calc.subtract(5, 3)
    end

    def test_multiplication
      assert_equal 12, @calc.multiply(3, 4)
    end

    def test_division
      assert_in_delta 2.5, @calc.divide(5, 2), 0.001
    end

    def test_division_by_zero
      assert_raises(ArgumentError) { @calc.divide(1, 0) }
    end

    def test_nil_handling
      assert_nil nil
    end
  end
RUBY

test_file = File.join(test_dir, "test_calculator.rb")
File.write(test_file, test_code)

puts "\n--- Running tests ---"
system("C:/Ruby34-x64/bin/ruby.exe #{test_file}")

FileUtils.rm_rf(test_dir)
puts "\nSESSION78-OK"
