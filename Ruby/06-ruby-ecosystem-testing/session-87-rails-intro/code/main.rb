# جلسه ۸۷ — Rails Intro Demo
# یک Rails app واقعی (minimal) می‌سازد و MVC را تست می‌کند
require 'fileutils'

puts "=== Rails Intro Demo ==="

app_dir = File.join(Dir.pwd, "demo_app")

RAILS_NEW = "C:/Ruby34-x64/bin/rails.bat new #{app_dir} " \
  "--minimal --skip-git --skip-solid --skip-kamal --skip-dev-gems " \
  "--skip-docker --skip-ci --skip-rubocop --skip-brakeman " \
  "--skip-bundler-audit --skip-thruster --skip-bootsnap " \
  "--skip-test --skip-system-test --skip-action-mailbox " \
  "--skip-action-text --skip-action-cable --skip-active-storage " \
  "--skip-active-job --skip-jbuilder --skip-hotwire --skip-javascript --skip-bundle"

unless File.exist?(File.join(app_dir, "config", "application.rb"))
  puts "Creating Rails app (minimal)..."
  system(RAILS_NEW, exception: true)
end

# Gemfile مینیمال برای محیط بدون native build tools
minimal_gemfile = <<~'GEMFILE'
  source "https://rubygems.org"

  gem "railties", "~> 8.1.4"
  gem "activerecord", "~> 8.1.4"
  gem "actionpack", "~> 8.1.4"
  gem "actionview", "~> 8.1.4"
  gem "activemodel", "~> 8.1.4"
  gem "activesupport", "~> 8.1.4"
  gem "propshaft"
  gem "sqlite3", ">= 2.1"
  gem "tzinfo-data", platforms: %i[windows jruby]
GEMFILE

File.write(File.join(app_dir, "Gemfile"), minimal_gemfile)
FileUtils.rm_f(File.join(app_dir, "Gemfile.lock"))

puts "\n--- bundle install ---"
system("C:/Ruby34-x64/bin/ruby.exe C:/Ruby34-x64/bin/bundle install --local", chdir: app_dir)

puts "\n--- Rails version ---"
system("C:/Ruby34-x64/bin/ruby.exe bin/rails runner 'puts Rails.version'", chdir: app_dir)

puts "\n--- Generating Post scaffold ---"
system("C:/Ruby34-x64/bin/ruby.exe bin/rails generate scaffold Post title:string body:text published:boolean", chdir: app_dir)

puts "\n--- Migrating ---"
system("C:/Ruby34-x64/bin/ruby.exe bin/rails db:migrate", chdir: app_dir)

puts "\n--- Testing model ---"
system("C:/Ruby34-x64/bin/ruby.exe bin/rails runner 'p = Post.create!(title: \"Hello Rails\", body: \"It works!\", published: true); puts p.inspect; puts \"Count: \#{Post.count}\"'", chdir: app_dir)

puts "\n--- Routes ---"
system("C:/Ruby34-x64/bin/ruby.exe bin/rails routes 2>&1 | head -15", chdir: app_dir)

puts "\nSESSION87-OK"
