# پروژهٔ جلسه ۷۶ — Project Setup با Bundler (Solution)
# این اسکریپت یک پروژهٔ کامل با Gemfile می‌سازد و آن را تست می‌کند
require 'fileutils'

puts "=== Project Setup with Bundler ==="

project_dir = File.join(Dir.pwd, "my_ruby_project")
FileUtils.mkdir_p(File.join(project_dir, "lib"))
FileUtils.mkdir_p(File.join(project_dir, "test"))

# Gemfile
gemfile = <<~GEMFILE
  source "https://rubygems.org"

  gem "minitest", "~> 5.0"
  gem "rake", "~> 13.0"

  group :development, :test do
    gem "rspec", "~> 3.12"
  end
GEMFILE
File.write(File.join(project_dir, "Gemfile"), gemfile)

# lib/calculator.rb
calculator = <<~RUBY
  class Calculator
    def add(a, b) = a + b
    def subtract(a, b) = a - b
    def multiply(a, b) = a * b
    def divide(a, b)
      raise ArgumentError, "Division by zero" if b == 0
      a.to_f / b
    end
  end
RUBY
File.write(File.join(project_dir, "lib", "calculator.rb"), calculator)

# test/test_calculator.rb
test_file = <<~RUBY
  $LOAD_PATH.unshift File.expand_path("../lib", __dir__)
  require 'minitest/autorun'
  require 'calculator'

  class CalculatorTest < Minitest::Test
    def setup
      @calc = Calculator.new
    end

    def test_add
      assert_equal 5, @calc.add(2, 3)
    end

    def test_subtract
      assert_equal 2, @calc.subtract(5, 3)
    end

    def test_divide_by_zero
      assert_raises(ArgumentError) { @calc.divide(1, 0) }
    end
  end
RUBY
File.write(File.join(project_dir, "test", "test_calculator.rb"), test_file)

# Rakefile
rakefile = <<~RAKE
  require 'rake/testtask'

  Rake::TestTask.new(:test) do |t|
    t.libs << 'lib'
    t.libs << 'test'
    t.test_files = FileList['test/test_*.rb']
  end

  task :default => :test
RAKE
File.write(File.join(project_dir, "Rakefile"), rakefile)

puts "Project created at #{project_dir}"
puts "Files:"
Dir.glob(File.join(project_dir, "**", "*")).each { |f| puts "  #{f.sub(project_dir, '')}" }

# اجرای تست با minitest مستقیم (بدون bundle برای سادگی)
puts "\n--- Running tests ---"
system("C:/Ruby34-x64/bin/ruby.exe -I lib -I test test/test_calculator.rb", chdir: project_dir)

# پاک‌سازی
puts "\nCleaning up demo project..."
FileUtils.rm_rf(project_dir)

puts "\nPROJECT-COMPLETE"
