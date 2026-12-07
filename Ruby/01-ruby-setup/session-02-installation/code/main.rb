# جلسه ۲ — تست Environment
puts "=== Ruby Environment Check ==="

puts "Ruby version: #{RUBY_VERSION}"
puts "Ruby patchlevel: #{RUBY_PATCHLEVEL}"
puts "Platform: #{RUBY_PLATFORM}"
puts "Engine: #{RUBY_ENGINE}"
puts "Gems dir: #{Gem.dir}"
puts "Gem paths:"
Gem.path.each { |p| puts "  #{p}" }

puts "\n--- Bundler ---"
begin
  require 'bundler'
  puts "Bundler version: #{Bundler::VERSION}"
rescue LoadError
  puts "Bundler not installed"
end

puts "\n--- Common gems ---"
%w[json yaml csv date time].each do |lib|
  begin
    require lib
    puts "  #{lib}: OK"
  rescue LoadError
    puts "  #{lib}: NOT FOUND"
  end
end

puts "\n--- Test script ---"
puts "Hello from Ruby #{RUBY_VERSION}!"

puts "\nSESSION02-OK"
