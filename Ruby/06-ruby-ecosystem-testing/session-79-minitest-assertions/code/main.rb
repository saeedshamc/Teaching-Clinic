# جلسه ۷۹ — Minitest Assertions Demo
require 'fileutils'

puts "=== Minitest Assertions Demo ==="

test_dir = File.join(Dir.pwd, "tmp_assertions")
FileUtils.mkdir_p(test_dir)

test_code = <<~RUBY
  require 'minitest/autorun'

  class Sample
    attr_reader :name, :values
    def initialize(name)
      @name = name
      @values = [1, 2, 3]
    end
    def greet = "Hello, \#{@name}"
    def valid? = @name.length > 0
  end

  class AssertionsTest < Minitest::Test
    def setup
      @sample = Sample.new("Alice")
    end

    def test_basic_assertions
      assert true
      refute false
      assert_equal "Alice", @sample.name
      refute_equal "Bob", @sample.name
      assert_nil nil
      refute_nil @sample.name
    end

    def test_same
      obj = Object.new
      assert_same obj, obj
      refute_same Object.new, Object.new
    end

    def test_numeric_assertions
      assert_in_delta 3.14, Math::PI, 0.01
      assert_in_epsilon 1.0, 1.0 + 1e-10
      assert_operator 5, :>, 3
      assert_operator 5, :<=, 5
      refute_operator 3, :>, 5
    end

    def test_collection_assertions
      arr = [1, 2, 3]
      assert_includes arr, 2
      refute_includes arr, 5
      assert_empty []
      refute_empty arr
      assert_match /\\d+/, "abc123"
      refute_match /\\d/, "abc"
    end

    def test_object_assertions
      assert_instance_of String, "hello"
      refute_instance_of Integer, "hello"
      assert_kind_of Numeric, 42
      assert_respond_to @sample, :greet
      refute_respond_to @sample, :nonexistent
    end

    def test_exception_assertions
      assert_raises(ArgumentError) { Integer("abc") }
      assert_raises(ZeroDivisionError) { 1 / 0 }
    end

    def test_io_assertions
      assert_output(/hello/, /warning/) do
        puts "hello"
        warn "warning"
      end
      assert_silent { x = 1 + 1 }
    end

    def test_throw_assertions
      assert_throws(:done) { throw :done }
      result = catch(:value) { throw :value, 42 }
      assert_equal 42, result
    end

    def test_custom_message
      assert_equal 5, 2 + 3, "Math is broken!"
      assert @sample.valid?, "Sample should be valid"
    end

    def test_skip
      skip "Skipping this test" if RUBY_PLATFORM =~ /darwin/
      assert true
    end
  end
RUBY

test_file = File.join(test_dir, "test_assertions.rb")
File.write(test_file, test_code)

puts "--- Running assertions test ---"
system("C:/Ruby34-x64/bin/ruby.exe #{test_file}")

FileUtils.rm_rf(test_dir)
puts "\nSESSION79-OK"
