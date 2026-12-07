# پروژهٔ جلسه ۷۷ — ساخت gem کامل (Solution)
require 'fileutils'

puts "=== Building a Complete Gem ==="

gem_dir = File.join(Dir.pwd, "string_utils")
FileUtils.mkdir_p(File.join(gem_dir, "lib", "string_utils"))
FileUtils.mkdir_p(File.join(gem_dir, "test"))

# lib/string_utils.rb
File.write(File.join(gem_dir, "lib", "string_utils.rb"), <<~RUBY)
  require_relative "string_utils/version"

  module StringUtils
    def self.reverse(str)
      str.reverse
    end

    def self.palindrome?(str)
      cleaned = str.downcase.gsub(/[^a-z0-9]/, "")
      cleaned == cleaned.reverse
    end

    def self.titleize(str)
      str.split.map(&:capitalize).join(" ")
    end

    def self.snake_to_camel(str)
      str.split("_").map.with_index { |w, i| i == 0 ? w : w.capitalize }.join
    end
  end
RUBY

# lib/string_utils/version.rb
File.write(File.join(gem_dir, "lib", "string_utils", "version.rb"), <<~RUBY)
  module StringUtils
    VERSION = "1.0.0"
  end
RUBY

# string_utils.gemspec
File.write(File.join(gem_dir, "string_utils.gemspec"), <<~GEMSPEC)
  Gem::Specification.new do |s|
    s.name        = "string_utils"
    s.version     = "1.0.0"
    s.summary     = "String utility functions"
    s.authors     = ["Developer"]
    s.files       = Dir["lib/**/*"]
    s.require_paths = ["lib"]
    s.add_development_dependency "minitest", "~> 5.0"
  end
GEMSPEC

# test/test_string_utils.rb
File.write(File.join(gem_dir, "test", "test_string_utils.rb"), <<~RUBY)
  $LOAD_PATH.unshift File.expand_path("../lib", __dir__)
  require 'minitest/autorun'
  require 'string_utils'

  class StringUtilsTest < Minitest::Test
    def test_reverse
      assert_equal "olleh", StringUtils.reverse("hello")
    end

    def test_palindrome
      assert StringUtils.palindrome?("racecar")
      assert StringUtils.palindrome?("A man, a plan, a canal: Panama")
      refute StringUtils.palindrome?("hello")
    end

    def test_titleize
      assert_equal "Hello World", StringUtils.titleize("hello world")
    end

    def test_snake_to_camel
      assert_equal "userName", StringUtils.snake_to_camel("user_name")
    end
  end
RUBY

# README.md
File.write(File.join(gem_dir, "README.md"), <<~MD)
  # string_utils

  String utility functions for Ruby.

  ## Usage

  \`\`\`ruby
  require 'string_utils'

  StringUtils.reverse("hello")        # => "olleh"
  StringUtils.palindrome?("racecar")  # => true
  StringUtils.titleize("hello world") # => "Hello World"
  StringUtils.snake_to_camel("user_name") # => "userName"
  \`\`\`
MD

puts "Gem structure created:"
Dir.glob(File.join(gem_dir, "**", "*")).each do |f|
  puts "  #{f.sub(gem_dir, '')}"
end

# اجرای تست‌ها
puts "\n--- Running tests ---"
system("C:/Ruby34-x64/bin/ruby.exe -I lib -I test test/test_string_utils.rb", chdir: gem_dir)

# ساخت gem
puts "\n--- Building gem ---"
system("C:/Ruby34-x64/bin/ruby.exe C:/Ruby34-x64/bin/gem build string_utils.gemspec", chdir: gem_dir)

# نصب gem محلی
puts "\n--- Installing gem locally ---"
system("C:/Ruby34-x64/bin/ruby.exe C:/Ruby34-x64/bin/gem install --local ./string_utils-1.0.0.gem --install-dir ./gems", chdir: gem_dir)

# استفاده از gem نصب‌شده
puts "\n--- Using installed gem ---"
system("C:/Ruby34-x64/bin/ruby.exe -I gems/gems/string_utils-1.0.0/lib -e \"require 'string_utils'; puts StringUtils.palindrome?('racecar')\"", chdir: gem_dir)

# پاک‌سازی
puts "\nCleaning up..."
FileUtils.rm_rf(gem_dir)

puts "\nPROJECT-COMPLETE"
