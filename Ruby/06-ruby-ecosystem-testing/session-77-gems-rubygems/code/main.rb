# جلسه ۷۷ — Gems Demo
puts "=== Gems & RubyGems Demo ==="

# لیست gems نصب‌شده (نمونه)
puts "\n--- Installed gems (sample) ---"
%w[json csv date minitest rake benchmark].each do |gem_name|
  begin
    require gem_name
    puts "  #{gem_name}: loaded OK"
  rescue LoadError => e
    puts "  #{gem_name}: FAILED - #{e.message}"
  end
end

# استفاده از چند gem با هم
puts "\n--- Using multiple gems ---"
require 'json'
require 'csv'
require 'date'
require 'benchmark'

data = { name: "Test", date: Date.today.to_s, values: [1,2,3] }
puts "JSON: #{JSON.generate(data)}"
puts "Date: #{Date.parse(data[:date]).strftime("%Y/%m/%d")}"

# ساختار یک gem نمونه
puts "\n--- Gem structure example ---"
gem_structure = {
  "my_gem/" => [
    "lib/my_gem.rb",
    "lib/my_gem/version.rb",
    "lib/my_gem/core.rb",
    "my_gem.gemspec",
    "Gemfile",
    "README.md",
    "test/test_my_gem.rb"
  ]
}

gem_structure.each do |dir, files|
  puts dir
  files.each { |f| puts "  #{f}" }
end

# gemspec نمونه
puts "\n--- Sample gemspec ---"
gemspec = <<~GEMSPEC
  Gem::Specification.new do |s|
    s.name        = "my_gem"
    s.version     = "1.0.0"
    s.summary     = "A useful gem"
    s.authors     = ["Developer"]
    s.files       = Dir["lib/**/*"]
    s.require_paths = ["lib"]
    s.add_dependency "json", "~> 2.0"
    s.add_development_dependency "minitest", "~> 5.0"
  end
GEMSPEC
puts gemspec

# تست benchmark-ips اگر نصب باشد
puts "\n--- benchmark-ips check ---"
begin
  require 'benchmark/ips'
  puts "benchmark-ips available"
rescue LoadError
  puts "benchmark-ips not installed (gem install benchmark-ips)"
end

puts "\nSESSION77-OK"
