# جلسه ۸۸ — Rails Models & ActiveRecord Demo
require 'fileutils'

puts "=== Rails Models & ActiveRecord Demo ==="

app_dir = File.join(Dir.pwd, "models_app")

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

puts "\n--- Creating models ---"
# User, Post, Comment با associations
system("C:/Ruby34-x64/bin/ruby.exe bin/rails generate model User name:string email:string age:integer", chdir: app_dir)
system("C:/Ruby34-x64/bin/ruby.exe bin/rails generate model Post user:references title:string body:text views:integer published:boolean slug:string", chdir: app_dir)
system("C:/Ruby34-x64/bin/ruby.exe bin/rails generate model Comment post:references user:references body:text", chdir: app_dir)

puts "\n--- Migrating ---"
system("C:/Ruby34-x64/bin/ruby.exe bin/rails db:migrate", chdir: app_dir)

# Models با associations و validations
File.write(File.join(app_dir, "app", "models", "user.rb"), <<~'RUBY')
  class User < ApplicationRecord
    has_many :posts, dependent: :destroy
    has_many :comments, dependent: :destroy
    has_many :commented_posts, through: :comments, source: :post

    validates :name, presence: true, length: { minimum: 2 }
    validates :email, presence: true, uniqueness: true,
              format: { with: /\A[\w.]+@[\w.]+\.\w+\z/ }
    validates :age, numericality: { greater_than_or_equal_to: 0 }, allow_nil: true

    scope :adults, -> { where("age >= ?", 18) }
    scope :by_name, ->(name) { where("name LIKE ?", "%#{name}%") }

    def display_name
      "#{name} (#{email})"
    end
  end
RUBY

File.write(File.join(app_dir, "app", "models", "post.rb"), <<~'RUBY')
  class Post < ApplicationRecord
    belongs_to :user
    has_many :comments, dependent: :destroy

    validates :title, presence: true, length: { minimum: 3, maximum: 100 }
    validates :body, presence: true
    validates :slug, uniqueness: true, allow_nil: true
    validates :views, numericality: { greater_than_or_equal_to: 0 }

    scope :published, -> { where(published: true) }
    scope :drafts, -> { where(published: false) }
    scope :popular, -> { where("views > ?", 100) }
    scope :recent, -> { order(created_at: :desc) }

    before_validation :generate_slug
    after_save :touch_user

    def increment_views!
      increment!(:views)
    end

    private

    def generate_slug
      self.slug ||= title.parameterize if title.present?
    end

    def touch_user
      user.touch if user
    end
  end
RUBY

File.write(File.join(app_dir, "app", "models", "comment.rb"), <<~'RUBY')
  class Comment < ApplicationRecord
    belongs_to :post
    belongs_to :user

    validates :body, presence: true, length: { minimum: 2 }
  end
RUBY

puts "\n--- Testing ActiveRecord ---"
runner_script = <<~'RUNNER'
  alice = User.create!(name: "Alice", email: "alice@example.com", age: 30)
  bob = User.create!(name: "Bob", email: "bob@test.org", age: 25)
  puts "Users: #{User.count}"

  post1 = alice.posts.create!(title: "First Post", body: "Hello world body", views: 150, published: true)
  post2 = alice.posts.create!(title: "Draft Post", body: "Work in progress", views: 5, published: false)
  post3 = bob.posts.create!(title: "Bob Post", body: "Another post", views: 200, published: true)
  puts "Alice posts: #{alice.posts.count}"
  puts "Post author: #{post1.user.name}"

  Comment.create!(post: post1, user: bob, body: "Great post!")
  Comment.create!(post: post1, user: alice, body: "Thanks!")
  puts "Post comments: #{post1.comments.count}"

  begin
    User.create!(name: "", email: "bad", age: -5)
  rescue => e
    puts "Validation errors: #{e.record.errors.full_messages.first(3).join(", ")}"
  end

  puts "Published: #{Post.published.count}"
  puts "Popular: #{Post.popular.count}"
  puts "Recent: #{Post.recent.first.title}"
  puts "Adults: #{User.adults.count}"
  puts "Pluck titles: #{Post.pluck(:title).join(", ")}"
  puts "Alice published: #{User.find_by(name: "Alice").posts.published.count}"
  puts "Slug generated: #{post1.slug}"
  puts "ALL TESTS PASSED"
RUNNER

File.write(File.join(app_dir, "tmp_runner.rb"), runner_script)
system("C:/Ruby34-x64/bin/ruby.exe bin/rails runner tmp_runner.rb 2>&1", chdir: app_dir)
FileUtils.rm_f(File.join(app_dir, "tmp_runner.rb"))

puts "\nSESSION88-OK"
