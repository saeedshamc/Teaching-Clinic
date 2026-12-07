# پروژهٔ جلسه ۲ — Environment Setup Solution
puts "=== Environment Setup Test ==="

puts "Ruby: #{RUBY_VERSION}"
puts "Platform: #{RUBY_PLATFORM}"
puts "Gems path: #{Gem.dir}"

# Check if bundler is available
begin
  require 'bundler'
  puts "Bundler: #{Bundler::VERSION}"
rescue LoadError
  puts "Bundler: not installed"
end

# Test JSON
begin
  require 'json'
  data = {name: "test", value: 42}
  json = JSON.generate(data)
  puts "JSON test: #{json}"
rescue LoadError
  puts "JSON: not available"
end

puts "\nEnvironment is ready!"
puts "PROJECT-COMPLETE"
