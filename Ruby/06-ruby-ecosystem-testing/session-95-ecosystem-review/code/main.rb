# جلسه ۹۵ — کد دمو: Ecosystem Review
puts "=== Ecosystem Review Demo ==="

# ۱. Gems & Bundler
puts "\n--- Gems & Bundler ---"
puts "Installed gems: #{Gem::Specification.count}"
puts "Bundler version: #{Bundler::VERSION}" rescue puts "Bundler not loaded"

# ۲. Testing (Minitest)
puts "\n--- Minitest ---"
require 'minitest/autorun'

class SampleTest < Minitest::Test
  def test_addition
    assert_equal 4, 2 + 2
  end

  def test_string
    assert_includes "hello world", "world"
  end
end

# ۳. RSpec (if available)
puts "\n--- RSpec ---"
begin
  require 'rspec'
  puts "RSpec loaded: #{RSpec::Core::Version::STRING}"
rescue LoadError
  puts "RSpec not installed (run: gem install rspec)"
end

# ۴. Sinatra
puts "\n--- Sinatra ---"
begin
  require 'sinatra/base'
  puts "Sinatra loaded: #{Sinatra::VERSION}"
rescue LoadError
  puts "Sinatra not installed"
end

# ۵. Metaprogramming
puts "\n--- Metaprogramming ---"
class Dynamic
  %i[foo bar baz].each do |name|
    define_method(name) { "I am #{name}" }
  end
end

d = Dynamic.new
puts "Dynamic methods: #{d.foo}, #{d.bar}, #{d.baz}"

# ۶. Performance
puts "\n--- Performance ---"
require 'benchmark'

result = Benchmark.measure do
  (1..100_000).map { |x| x * 2 }.select { |x| x > 100 }.reduce(:+)
end
puts "100k operations: #{result.real.round(4)}s"

# ۷. Best practices demo
puts "\n--- Best Practices ---"

# Frozen constant
CONFIG = { timeout: 30, retries: 3 }.freeze
puts "Config frozen: #{CONFIG.frozen?}"

# Symbol keys
user = { name: "Ali", age: 25 }
puts "User: #{user[:name]}, #{user[:age]}"

# Memoization
class ExpensiveCalc
  def initialize
    @cache = {}
  end

  def calculate(n)
    @cache[n] ||= begin
      # simulate expensive operation
      sleep(0.001)
      n * n
    end
  end
end

calc = ExpensiveCalc.new
calc.calculate(5)
calc.calculate(5)  # cached
puts "Memoized calculate(5): instant second call"

# Error handling
puts "\n--- Error Handling ---"
begin
  raise ArgumentError, "Invalid input"
rescue ArgumentError => e
  puts "Caught: #{e.message}"
ensure
  puts "Cleanup done"
end

puts "\nREVIEW COMPLETE"
