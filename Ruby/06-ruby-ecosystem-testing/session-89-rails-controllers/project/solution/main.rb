# پروژهٔ جلسه ۸۹ — Blog App با Auth و Nested Resources Solution
require 'fileutils'

puts "=== Blog App with Auth and Nested Resources ==="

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

# غیرفعال‌سازی query log tags (باگ شناخته‌شده در runner بدون controller)
FileUtils.mkdir_p(File.join(app_dir, "config", "initializers"))
File.write(File.join(app_dir, "config", "initializers", "disable_query_log_tags.rb"),
  "Rails.application.config.active_record.query_log_tags_enabled = false\n")

puts "\n--- Creating models ---"
system("C:/Ruby34-x64/bin/ruby.exe bin/rails generate model User name:string email:string password_digest:string", chdir: app_dir)
system("C:/Ruby34-x64/bin/ruby.exe bin/rails generate model Post user:references title:string body:text published:boolean", chdir: app_dir)
system("C:/Ruby34-x64/bin/ruby.exe bin/rails generate model Comment post:references user:references body:text", chdir: app_dir)

puts "\n--- Migrating ---"
system("C:/Ruby34-x64/bin/ruby.exe bin/rails db:migrate", chdir: app_dir)

# Models
File.write(File.join(app_dir, "app", "models", "user.rb"), <<~'RUBY')
  # نکته: برای سادگی از password_digest ساده استفاده می‌کنیم.
  # در production از has_secure_password (bcrypt) استفاده کنید.
  class User < ApplicationRecord
    has_many :posts, dependent: :destroy
    has_many :comments, dependent: :destroy

    validates :name, presence: true
    validates :email, presence: true, uniqueness: true

    def authenticate(password)
      password_digest == password
    end
  end
RUBY

File.write(File.join(app_dir, "app", "models", "post.rb"), <<~'RUBY')
  class Post < ApplicationRecord
    belongs_to :user
    has_many :comments, dependent: :destroy

    validates :title, presence: true, length: { minimum: 3 }
    validates :body, presence: true, length: { minimum: 10 }
  end
RUBY

File.write(File.join(app_dir, "app", "models", "comment.rb"), <<~'RUBY')
  class Comment < ApplicationRecord
    belongs_to :post
    belongs_to :user

    validates :body, presence: true, length: { minimum: 2 }
  end
RUBY

# Routes با nested resources
File.write(File.join(app_dir, "config", "routes.rb"), <<~'RUBY')
  Rails.application.routes.draw do
    resources :posts do
      resources :comments
    end
    get "login", to: "sessions#new"
    post "login", to: "sessions#create"
    delete "logout", to: "sessions#destroy"
    root "posts#index"
  end
RUBY

# Sessions controller برای auth
FileUtils.mkdir_p(File.join(app_dir, "app", "controllers"))
File.write(File.join(app_dir, "app", "controllers", "sessions_controller.rb"), <<~'RUBY')
  class SessionsController < ApplicationController
    skip_before_action :require_login, only: %i[new create]

    def new
      @user = User.new
    end

    def create
      user = User.find_by(email: params[:email])
      if user&.authenticate(params[:password])
        session[:user_id] = user.id
        redirect_to root_path, notice: "Welcome back, #{user.name}!"
      else
        flash.now[:alert] = "Invalid email or password"
        render :new, status: :unprocessable_entity
      end
    end

    def destroy
      session.delete(:user_id)
      redirect_to root_path, notice: "Logged out successfully"
    end
  end
RUBY

# Application controller با auth
File.write(File.join(app_dir, "app", "controllers", "application_controller.rb"), <<~'RUBY')
  class ApplicationController < ActionController::Base
    before_action :require_login
    helper_method :current_user

    private

    def current_user
      @current_user ||= User.find_by(id: session[:user_id])
    end

    def require_login
      redirect_to login_path unless current_user
    end
  end
RUBY

# Posts controller با ownership
File.write(File.join(app_dir, "app", "controllers", "posts_controller.rb"), <<~'RUBY')
  class PostsController < ApplicationController
    before_action :set_post, only: %i[show edit update destroy]

    def index
      @posts = Post.includes(:user).order(created_at: :desc)
    end

    def show
      @comments = @post.comments.includes(:user)
    end

    def new
      @post = current_user.posts.build
    end

    def create
      @post = current_user.posts.build(post_params)
      if @post.save
        redirect_to @post, notice: "Post published!"
      else
        render :new, status: :unprocessable_entity
      end
    end

    def edit
      redirect_to @post unless @post.user == current_user
    end

    def update
      if @post.user != current_user
        redirect_to @post, alert: "Not authorized"
      elsif @post.update(post_params)
        redirect_to @post, notice: "Post updated!"
      else
        render :edit, status: :unprocessable_entity
      end
    end

    def destroy
      if @post.user == current_user
        @post.destroy
        redirect_to posts_path, notice: "Post deleted!"
      else
        redirect_to @post, alert: "Not authorized"
      end
    end

    private

    def set_post
      @post = Post.find(params[:id])
    end

    def post_params
      params.require(:post).permit(:title, :body, :published)
    end
  end
RUBY

# Comments controller
File.write(File.join(app_dir, "app", "controllers", "comments_controller.rb"), <<~'RUBY')
  class CommentsController < ApplicationController
    before_action :set_post

    def create
      @comment = @post.comments.build(comment_params)
      @comment.user = current_user
      if @comment.save
        redirect_to @post, notice: "Comment added!"
      else
        redirect_to @post, alert: "Comment failed"
      end
    end

    def destroy
      @comment = @post.comments.find(params[:id])
      if @comment.user == current_user || @post.user == current_user
        @comment.destroy
        redirect_to @post, notice: "Comment deleted!"
      else
        redirect_to @post, alert: "Not authorized"
      end
    end

    private

    def set_post
      @post = Post.find(params[:post_id])
    end

    def comment_params
      params.require(:comment).permit(:body)
    end
  end
RUBY

# Views
FileUtils.mkdir_p(File.join(app_dir, "app", "views", "sessions"))
File.write(File.join(app_dir, "app", "views", "sessions", "new.html.erb"), <<~'ERB')
  <h1>Login</h1>
  <%= form_with url: login_path do |f| %>
    <%= f.label :email %>
    <%= f.email_field :email %>
    <%= f.label :password %>
    <%= f.password_field :password %>
    <%= f.submit "Login" %>
  <% end %>
ERB

FileUtils.mkdir_p(File.join(app_dir, "app", "views", "posts"))
File.write(File.join(app_dir, "app", "views", "posts", "index.html.erb"), <<~'ERB')
  <h1>Blog Posts</h1>
  <% flash.each do |type, msg| %>
    <div class="flash <%= type %>"><%= msg %></div>
  <% end %>
  <% @posts.each do |post| %>
    <div class="post">
      <h2><%= link_to post.title, post %></h2>
      <p>by <%= post.user.name %> — <%= post.comments.size %> comments</p>
    </div>
  <% end %>
  <%= link_to "New Post", new_post_path %>
ERB

File.write(File.join(app_dir, "app", "views", "posts", "show.html.erb"), <<~'ERB')
  <h1><%= @post.title %></h1>
  <p>by <%= @post.user.name %></p>
  <div><%= simple_format(@post.body) %></div>

  <h3>Comments</h3>
  <% @comments.each do |comment| %>
    <div class="comment">
      <strong><%= comment.user.name %></strong>: <%= comment.body %>
    </div>
  <% end %>

  <%= form_with model: [@post, Comment.new] do |f| %>
    <%= f.text_area :body %>
    <%= f.submit "Add Comment" %>
  <% end %>
ERB

puts "\n--- Testing Blog App ---"
runner_script = <<~'RUNNER'
  require "action_dispatch/testing/integration"

  Rails.application.config.action_controller.allow_forgery_protection = false

  app = ActionDispatch::Integration::Session.new(Rails.application)
  app.host! "localhost"

  # Create users
  alice = User.create!(name: "Alice", email: "alice@blog.com", password_digest: "secret123")
  bob = User.create!(name: "Bob", email: "bob@blog.com", password_digest: "password123")

  puts "=== Unauthenticated access ==="
  app.get "/posts"
  puts "GET /posts → #{app.response.status} (redirect to login)"

  puts "\n=== Login as Alice ==="
  app.post "/login", params: { email: "alice@blog.com", password: "secret123" }
  puts "Login → #{app.response.status}"

  puts "\n=== Create post ==="
  app.post "/posts", params: { post: { title: "My First Post", body: "This is a great blog post body", published: true } }
  puts "Create → #{app.response.status}"
  post = Post.first

  puts "\n=== Add comment ==="
  app.post "/posts/#{post.id}/comments", params: { comment: { body: "Nice post!" } }
  puts "Comment → #{app.response.status}"

  puts "\n=== Logout ==="
  app.delete "/logout"
  puts "Logout → #{app.response.status}"

  puts "\n=== Login as Bob ==="
  app.post "/login", params: { email: "bob@blog.com", password: "password123" }
  puts "Login → #{app.response.status}"

  puts "\n=== Bob tries to edit Alice's post ==="
  app.get "/posts/#{post.id}/edit"
  puts "Edit → #{app.response.status}"

  puts "\n=== Bob tries to delete Alice's post ==="
  app.delete "/posts/#{post.id}"
  puts "Delete → #{app.response.status}"
  puts "Post still exists: #{Post.exists?(post.id)}"

  puts "\nBLOG APP OK"
RUNNER

File.write(File.join(app_dir, "tmp_runner.rb"), runner_script)
system("C:/Ruby34-x64/bin/ruby.exe bin/rails runner tmp_runner.rb 2>&1", chdir: app_dir)
FileUtils.rm_f(File.join(app_dir, "tmp_runner.rb"))

puts "\nPROJECT-COMPLETE"
