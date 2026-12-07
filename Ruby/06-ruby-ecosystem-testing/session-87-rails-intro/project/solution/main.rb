# پروژهٔ جلسه ۸۷ — Blog App با Rails (Solution)
require 'fileutils'

puts "=== Blog App with Rails ==="

app_dir = File.join(Dir.pwd, "blog_app")

RAILS_NEW = "C:/Ruby34-x64/bin/rails.bat new #{app_dir} " \
  "--minimal --skip-git --skip-solid --skip-kamal --skip-dev-gems " \
  "--skip-docker --skip-ci --skip-rubocop --skip-brakeman " \
  "--skip-bundler-audit --skip-thruster --skip-bootsnap " \
  "--skip-test --skip-system-test --skip-action-mailbox " \
  "--skip-action-text --skip-action-cable --skip-active-storage " \
  "--skip-active-job --skip-jbuilder --skip-hotwire --skip-javascript --skip-bundle"

unless File.exist?(File.join(app_dir, "config", "application.rb"))
  puts "Creating Rails app..."
  system(RAILS_NEW, exception: true)
end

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
system("C:/Ruby34-x64/bin/ruby.exe C:/Ruby34-x64/bin/bundle install --local", chdir: app_dir)

puts "\n--- Generating Post scaffold ---"
system("C:/Ruby34-x64/bin/ruby.exe bin/rails generate scaffold Post title:string body:text published:boolean", chdir: app_dir)

puts "\n--- Generating Comment scaffold ---"
system("C:/Ruby34-x64/bin/ruby.exe bin/rails generate scaffold Comment post:references body:text author:string", chdir: app_dir)

puts "\n--- Running migrations ---"
system("C:/Ruby34-x64/bin/ruby.exe bin/rails db:migrate", chdir: app_dir)

post_model = File.join(app_dir, "app", "models", "post.rb")
File.write(post_model, <<~'RUBY')
  class Post < ApplicationRecord
    has_many :comments, dependent: :destroy
    validates :title, presence: true, length: { minimum: 3, maximum: 100 }
    validates :body, presence: true, length: { minimum: 10 }
    validates :published, inclusion: { in: [true, false] }
  end
RUBY

comment_model = File.join(app_dir, "app", "models", "comment.rb")
File.write(comment_model, <<~'RUBY')
  class Comment < ApplicationRecord
    belongs_to :post
    validates :body, presence: true, length: { minimum: 2 }
    validates :author, presence: true
  end
RUBY

routes_file = File.join(app_dir, "config", "routes.rb")
File.write(routes_file, <<~'RUBY')
  Rails.application.routes.draw do
    resources :posts do
      resources :comments
    end
    root "posts#index"
  end
RUBY

puts "\n--- Testing models ---"
system("C:/Ruby34-x64/bin/ruby.exe bin/rails runner 'p = Post.create!(title: \"My First Post\", body: \"This is a test post body\", published: true); c = Comment.create!(post: p, body: \"Great post!\", author: \"Alice\"); puts p.inspect[0..120]; puts c.inspect[0..120]; puts \"Posts: \#{Post.count}, Comments: \#{Comment.count}\"'", chdir: app_dir)

puts "\n--- Testing validations ---"
system("C:/Ruby34-x64/bin/ruby.exe bin/rails runner 'begin; Post.create!(title: \"\", body: \"\"); rescue => e; puts \"Validation error: \#{e.message[0..100]}\"; end'", chdir: app_dir)

puts "\n--- Routes ---"
system("C:/Ruby34-x64/bin/ruby.exe bin/rails routes 2>&1 | head -20", chdir: app_dir)

puts "\nPROJECT-COMPLETE"
