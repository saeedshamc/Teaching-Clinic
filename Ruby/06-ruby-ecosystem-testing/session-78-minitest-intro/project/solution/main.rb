# پروژهٔ جلسه ۷۸ — Calculator Test Suite Solution
require 'fileutils'

puts "=== Calculator Test Suite ==="

project_dir = File.join(Dir.pwd, "calculator_project")
FileUtils.mkdir_p(File.join(project_dir, "lib"))
FileUtils.mkdir_p(File.join(project_dir, "test"))

# lib/calculator.rb
File.write(File.join(project_dir, "lib", "calculator.rb"), <<~RUBY)
  class Calculator
    def add(a, b) = a + b
    def subtract(a, b) = a - b
    def multiply(a, b) = a * b

    def divide(a, b)
      raise ArgumentError, "Division by zero" if b == 0
      a.to_f / b
    end

    def power(base, exp) = base**exp

    def sqrt(n)
      raise ArgumentError, "Cannot sqrt negative" if n < 0
      Math.sqrt(n)
    end

    def percentage(value, percent)
      (value * percent) / 100.0
    end
  end
RUBY

# test/test_calculator.rb
File.write(File.join(project_dir, "test", "test_calculator.rb"), <<~RUBY)
  $LOAD_PATH.unshift File.expand_path("../lib", __dir__)
  require 'minitest/autorun'
  require 'calculator'

  class CalculatorTest < Minitest::Test
    def setup
      @calc = Calculator.new
    end

    def teardown
      # cleanup if needed
    end

    def test_addition
      assert_equal 5, @calc.add(2, 3)
      assert_equal(-1, @calc.add(-2, 1))
    end

    def test_subtraction
      assert_equal 2, @calc.subtract(5, 3)
      assert_equal 5, @calc.subtract(-2, -7)
    end

    def test_multiplication
      assert_equal 12, @calc.multiply(3, 4)
      assert_equal 0, @calc.multiply(0, 100)
    end

    def test_division
      assert_in_delta 2.5, @calc.divide(5, 2), 0.001
      assert_in_delta 0.5, @calc.divide(1, 2), 0.001
    end

    def test_division_by_zero
      assert_raises(ArgumentError) { @calc.divide(1, 0) }
    end

    def test_power
      assert_equal 8, @calc.power(2, 3)
      assert_equal 1, @calc.power(5, 0)
    end

    def test_sqrt
      assert_in_delta 2.0, @calc.sqrt(4), 0.001
      assert_in_delta 1.414, @calc.sqrt(2), 0.001
    end

    def test_sqrt_negative
      assert_raises(ArgumentError) { @calc.sqrt(-1) }
    end

    def test_percentage
      assert_in_delta 15.0, @calc.percentage(100, 15), 0.001
      assert_in_delta 7.5, @calc.percentage(50, 15), 0.001
    end
  end
RUBY

puts "Project created:"
Dir.glob(File.join(project_dir, "**", "*")).each do |f|
  puts "  #{f.sub(project_dir, '')}"
end

puts "\n--- Running test suite ---"
system("C:/Ruby34-x64/bin/ruby.exe -I lib -I test test/test_calculator.rb", chdir: project_dir)

puts "\nCleaning up..."
FileUtils.rm_rf(project_dir)

puts "\nPROJECT-COMPLETE"
