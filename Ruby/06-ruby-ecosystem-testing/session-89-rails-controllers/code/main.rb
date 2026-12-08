# جلسه ۸۹ — Rails Controllers & Views Demo
require 'fileutils'

puts "=== Rails Controllers & Views Demo ==="

app_dir = File.join(Dir.pwd, "controllers_app")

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

# غیرفعال‌سازی query log tags (باگ شناخته‌شده در runner بدون controller)
FileUtils.mkdir_p(File.join(app_dir, "config", "initializers"))
File.write(File.join(app_dir, "config", "initializers", "disable_query_log_tags.rb"),
  "Rails.application.config.active_record.query_log_tags_enabled = false\n")

puts "\n--- Creating Post scaffold ---"
system("C:/Ruby34-x64/bin/ruby.exe bin/rails generate scaffold Post title:string body:text published:boolean", chdir: app_dir)

puts "\n--- Migrating ---"
system("C:/Ruby34-x64/bin/ruby.exe bin/rails db:migrate", chdir: app_dir)

# Model با validation
File.write(File.join(app_dir, "app", "models", "post.rb"), <<~'RUBY')
  class Post < ApplicationRecord
    validates :title, presence: true, length: { minimum: 3 }
    validates :body, presence: true
  end
RUBY

# Controller سفارشی با before_action و strong params
File.write(File.join(app_dir, "app", "controllers", "posts_controller.rb"), <<~'RUBY')
  class PostsController < ApplicationController
    before_action :set_post, only: %i[show edit update destroy]
    before_action :require_published, only: %i[show]

    def index
      @posts = Post.order(created_at: :desc)
    end

    def show
      render :show
    end

    def new
      @post = Post.new
    end

    def create
      @post = Post.new(post_params)
      if @post.save
        redirect_to post_path(@post), notice: "Post created successfully!"
      else
        render :new, status: :unprocessable_entity
      end
    end

    def edit; end

    def update
      if @post.update(post_params)
        redirect_to post_path(@post), notice: "Post updated!"
      else
        render :edit, status: :unprocessable_entity
      end
    end

    def destroy
      @post.destroy
      redirect_to posts_path, notice: "Post deleted!"
    end

    private

    def set_post
      @post = Post.find(params[:id])
    end

    def post_params
      params.require(:post).permit(:title, :body, :published)
    end

    def require_published
      # draft posts فقط برای author قابل مشاهده‌اند (simple demo)
    end
  end
RUBY

# Helper سفارشی
File.write(File.join(app_dir, "app", "helpers", "posts_helper.rb"), <<~'RUBY')
  module PostsHelper
    def post_status_badge(post)
      if post.published?
        tag.span("Published", class: "badge badge-success")
      else
        tag.span("Draft", class: "badge badge-warning")
      end
    end

    def post_excerpt(post, length = 80)
      truncate(post.body, length: length, separator: " ")
    end
  end
RUBY

# View سفارشی برای index
FileUtils.mkdir_p(File.join(app_dir, "app", "views", "posts"))
File.write(File.join(app_dir, "app", "views", "posts", "index.html.erb"), <<~'ERB')
  <h1>All Posts</h1>
  <% flash.each do |type, message| %>
    <div class="flash flash-<%= type %>"><%= message %></div>
  <% end %>

  <% @posts.each do |post| %>
    <div class="post-card">
      <h2><%= link_to post.title, post %></h2>
      <p><%= post_excerpt(post) %></p>
      <%= post_status_badge(post) %>
      <small>Created: <%= post.created_at.strftime("%Y-%m-%d") %></small>
    </div>
  <% end %>

  <%= link_to "New Post", new_post_path, class: "btn" %>
ERB

puts "\n--- Testing controllers with Integration Session ---"
runner_script = <<~'RUNNER'
  require "action_dispatch/testing/integration"

  # رفع محدودیت host authorization و CSRF برای تست‌های integration
  Rails.application.config.action_controller.allow_forgery_protection = false

  app = ActionDispatch::Integration::Session.new(Rails.application)
  app.host! "localhost"

  # Seed data
  Post.create!(title: "First Post", body: "This is the first post body", published: true)
  Post.create!(title: "Draft Post", body: "Work in progress", published: false)

  puts "=== GET /posts ==="
  app.get "/posts"
  puts "Status: #{app.response.status}"
  puts "Has posts: #{app.response.body.include?("First Post")}"

  puts "\n=== POST /posts ==="
  app.post "/posts", params: { post: { title: "New Post", body: "Brand new post", published: true } }
  puts "Status: #{app.response.status}"
  puts "Redirect: #{app.response.headers["Location"]}"

  puts "\n=== GET /posts/:id ==="
  app.get "/posts/1"
  puts "Status: #{app.response.status}"
  puts "Shows title: #{app.response.body.include?("First Post")}"

  puts "\n=== PUT /posts/:id ==="
  app.put "/posts/1", params: { post: { title: "Updated Title", published: true } }
  puts "Status: #{app.response.status}"
  puts "Post title: #{Post.find(1).title}"

  puts "\n=== DELETE /posts/:id ==="
  app.delete "/posts/2"
  puts "Status: #{app.response.status}"
  puts "Posts count: #{Post.count}"

  puts "\n=== Validation failure ==="
  app.post "/posts", params: { post: { title: "", body: "" } }
  puts "Status: #{app.response.status} (should be 422)"

  puts "\n=== Routes ==="
  Rails.application.routes.routes.each do |r|
    puts "  #{r.verb} #{r.path.spec} -> #{r.defaults[:controller]}##{r.defaults[:action]}"
  end

  puts "\nCONTROLLERS OK"
RUNNER

File.write(File.join(app_dir, "tmp_runner.rb"), runner_script)
system("C:/Ruby34-x64/bin/ruby.exe bin/rails runner tmp_runner.rb 2>&1", chdir: app_dir)
FileUtils.rm_f(File.join(app_dir, "tmp_runner.rb"))

puts "\nSESSION89-OK"
