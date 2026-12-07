# جلسه ۷۵ — Stdlib Review: همهٔ مفاهیم کلیدی فاز ۴
require 'date'
require 'time'
require 'csv'
require 'json'
require 'yaml'
require 'benchmark'

puts "=== Ruby Stdlib Review ==="

# --- Time & Date (جلسات ۵۶، ۵۹، ۶۰) ---
puts "\n--- Time & Date ---"
now = Time.now
puts "Now: #{now.strftime("%Y-%m-%d %H:%M:%S %z")}"
puts "Tomorrow: #{(now + 86400).strftime("%Y-%m-%d")}"
puts "Next week: #{(now + 7*86400).strftime("%Y-%m-%d")}"
puts "ISO8601: #{now.iso8601}"
puts "Parsed: #{Time.parse("2024-03-15 14:30:00 +0330")}"

d = Date.today
puts "Date today: #{d} (#{d.strftime("%A")})"
puts "Next Friday: #{d + ((5 - d.wday) % 7)}"
puts "Days until 2025-01-01: #{(Date.new(2025,1,1) - d).to_i}"

# --- String processing (جلسات ۵۷، ۶۱، ۶۲) ---
puts "\n--- String Processing ---"
text = "User: john@example.com, Age: 30, City: Tehran"
email = text[/[\w.]+@[\w.]+\.\w+/]
puts "Email found: #{email}"
puts "Scan ages: #{text.scan(/\d+/)}"
puts "Sub: #{text.sub("john", "mary")}"
puts "Gsub: #{text.gsub(/\w+@\w+\.\w+/, "[EMAIL]")}"
puts "Format: #{format("%05d-%s-%0.2f", 42, "item", 3.14159)}"

# Named captures
md = text.match(/User: (?<name>[\w.]+)@(?<domain>[\w.]+)\.(?<tld>\w+)/)
puts "Named groups: #{md[:name]} @ #{md[:domain]}.#{md[:tld]}"

# --- Pattern matching (جلسه ۶۳) ---
puts "\n--- Pattern Matching ---"
record = { type: :user, name: "Alice", age: 28, active: true }
case record
in { type: :user, name:, age: Integer => a } if a > 18
  puts "Adult user: #{name} (#{a})"
in { type: :admin }
  puts "Admin"
else
  puts "Other"
end

arr = [1, "two", 3.0, nil]
case arr
in [Integer, String, Float, nil]
  puts "Array matches pattern"
end

# --- Enumerable advanced (جلسه ۶۶) ---
puts "\n--- Enumerable Advanced ---"
words = %w[ruby python java ruby go rust python]
puts "Tally: #{words.tally}"
puts "Chunk: #{[1,2,3,4,5,6].chunk_while { |a,b| b == a + 1 }.to_a}"
puts "Each_with_object: #{words.each_with_object(Hash.new(0)) { |w,h| h[w[0]] += 1 }}"
puts "Lazy: #{(1..Float::INFINITY).lazy.select(&:even?).first(5)}"

# --- Serialization (جلسه ۵۸) ---
puts "\n--- Serialization ---"
data = { name: "Test", values: [1,2,3], time: Time.now }
serialized = Marshal.dump(data)
puts "Marshal size: #{serialized.bytesize} bytes"
deserialized = Marshal.load(serialized)
puts "Round-trip: #{deserialized[:name]}, #{deserialized[:values].inspect}"

# --- Exceptions (جلسات ۶۷–۶۹) ---
puts "\n--- Exceptions ---"
class ConfigError < StandardError; end
class ValidationError < ConfigError; end

def parse_config(str)
  raise ValidationError, "Empty config" if str.empty?
  raise ConfigError, "Invalid format" unless str.include?("=")
  str.split("=").map(&:strip)
end

begin
  parse_config("bad config")
rescue ValidationError => e
  puts "Validation: #{e.message}"
rescue ConfigError => e
  puts "Config: #{e.message} (#{e.class})"
end

# catch/throw
result = catch(:done) do
  [1,2,3].each do |n|
    throw :done, "Found #{n}" if n == 2
  end
  "Not found"
end
puts "Catch/throw: #{result}"

# --- Benchmark (جلسه ۷۰) ---
puts "\n--- Benchmark ---"
require 'benchmark'
array = (1..10000).to_a
Benchmark.bm(10) do |x|
  x.report("map:")     { array.map { |i| i * 2 } }
  x.report("select:")  { array.select(&:even?) }
  x.report("reduce:")  { array.reduce(:+) }
end

# --- Debugging (جلسه ۷۱) ---
puts "\n--- Debugging ---"
def debug_example(x)
  puts "Before: #{x}"
  result = x * 2
  puts "After: #{result}"
  result
end
debug_example(21)

# --- UTF-8 (جلسه ۶۴) ---
puts "\n--- UTF-8 ---"
puts "Persian: #{"سلام".unicode_normalize(:nfc)}"
puts "Length: #{"سلام".length} chars"
puts "Upcase: #{"hello".upcase}"

# --- Bitwise (جلسه ۶۵) ---
puts "\n--- Bitwise ---"
puts "5 & 3 = #{5 & 3}, 5 | 3 = #{5 | 3}, 5 ^ 3 = #{5 ^ 3}"
puts "1 << 4 = #{1 << 4}, 256 >> 4 = #{256 >> 4}"
puts "~0 = #{~0}"

puts "\nSESSION75-OK"
