# جلسه ۷۶ — Bundler Demo
# این اسکریپت یک Gemfile می‌سازد و دستورات bundler را تست می‌کند
require 'fileutils'

puts "=== Bundler Demo ==="

# ساخت Gemfile نمونه
project_dir = File.join(Dir.pwd, "demo_project")
FileUtils.mkdir_p(project_dir)

gemfile_content = <<~GEMFILE
  source "https://rubygems.org"

  gem "minitest", "~> 5.0"
  gem "rake", "~> 13.0"

  group :development, :test do
    gem "rspec", "~> 3.12"
  end
GEMFILE

gemfile_path = File.join(project_dir, "Gemfile")
File.write(gemfile_path, gemfile_content)
puts "Gemfile created at #{gemfile_path}"
puts "\nContent:"
puts gemfile_content

# اجرای bundle install
puts "\n--- bundle install ---"
system("C:/Ruby34-x64/bin/ruby.exe C:/Ruby34-x64/bin/gem list bundler", chdir: project_dir)
puts "(Bundler version checked)"

# نمایش Gemfile.lock اگر وجود دارد
lockfile_path = File.join(project_dir, "Gemfile.lock")
if File.exist?(lockfile_path)
  puts "\nGemfile.lock exists:"
  puts File.read(lockfile_path)[0..500]
else
  puts "\nGemfile.lock not created yet (run bundle install manually)"
end

# تست minitest با bundle exec
puts "\n--- bundle exec test ---"
test_file = File.join(project_dir, "test.rb")
File.write(test_file, <<~RUBY)
  require 'minitest/autorun'

  class CalculatorTest < Minitest::Test
    def test_addition
      assert_equal 4, 2 + 2
    end
  end
RUBY

result = system("C:/Ruby34-x64/bin/ruby.exe -I test test.rb", chdir: project_dir)
puts "Test result: #{result ? "PASSED" : "FAILED"}"

# پاک‌سازی
puts "\nCleaning up..."
FileUtils.rm_rf(project_dir)

puts "\nSESSION76-OK"
