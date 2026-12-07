# پروژهٔ جلسه ۸۶ — Blog API Solution
require 'fileutils'

puts "=== Blog API with Sinatra ==="

project_dir = File.join(Dir.pwd, "blog_project")
FileUtils.mkdir_p(project_dir)

app_code = <<~'RUBY'
  require 'sinatra'
  require 'json'
  require 'securerandom'

  use Rack::Session::Cookie, secret: SecureRandom.hex(32)

  # Data stores
  USERS = {}
  POSTS = []
  COMMENTS = []
  REQUEST_LOG = Hash.new(0)

  helpers do
    def json_response(data, status_code = 200)
      status status_code
      content_type :json
      data.to_json
    end

    def current_user
      user_id = session[:user_id]
      user_id ? USERS[user_id] : nil
    end

    def require_auth!
      halt 401, { error: "Unauthorized" }.to_json unless current_user
    end

    def rate_limit!
      key = request.ip
      REQUEST_LOG[key] += 1
      if REQUEST_LOG[key] > 60  # 60 requests per window
        halt 429, { error: "Rate limit exceeded" }.to_json
      end
    end

    def find_post(id)
      post = POSTS.find { |p| p[:id] == id.to_i }
      halt 404, { error: "Post not found" }.to_json unless post
      post
    end
  end

  before do
    rate_limit!
  end

  # Auth routes
  post '/api/register' do
    email = params[:email]
    password = params[:password]
    halt 400, { error: "Email and password required" }.to_json if email.nil? || password.nil?

    user_id = SecureRandom.uuid
    USERS[user_id] = { id: user_id, email: email, password: password }
    session[:user_id] = user_id

    json_response({ user_id: user_id, email: email }, 201)
  end

  post '/api/login' do
    email = params[:email]
    password = params[:password]

    user = USERS.values.find { |u| u[:email] == email && u[:password] == password }
    halt 401, { error: "Invalid credentials" }.to_json unless user

    session[:user_id] = user[:id]
    json_response({ user_id: user[:id], email: user[:email] })
  end

  post '/api/logout' do
    session.clear
    json_response({ message: "Logged out" })
  end

  get '/api/me' do
    require_auth!
    json_response({ id: current_user[:id], email: current_user[:email] })
  end

  # Post routes
  get '/api/posts' do
    posts = POSTS.sort_by { |p| -p[:created_at].to_i }
    json_response(posts)
  end

  get '/api/posts/:id' do
    post = find_post(params[:id])
    comments = COMMENTS.select { |c| c[:post_id] == post[:id] }
    json_response(post.merge(comments: comments))
  end

  post '/api/posts' do
    require_auth!
    title = params[:title]
    body = params[:body]
    halt 400, { error: "Title and body required" }.to_json if title.nil? || body.nil?

    post = {
      id: POSTS.map { |p| p[:id] }.max.to_i + 1,
      title: title,
      body: body,
      author_id: current_user[:id],
      author_email: current_user[:email],
      created_at: Time.now.to_i,
      comments_count: 0
    }
    POSTS << post
    json_response(post, 201)
  end

  put '/api/posts/:id' do
    require_auth!
    post = find_post(params[:id])
    halt 403, { error: "Not authorized" }.to_json unless post[:author_id] == current_user[:id]

    post[:title] = params[:title] if params[:title]
    post[:body] = params[:body] if params[:body]
    post[:updated_at] = Time.now.to_i

    json_response(post)
  end

  delete '/api/posts/:id' do
    require_auth!
    post = find_post(params[:id])
    halt 403, { error: "Not authorized" }.to_json unless post[:author_id] == current_user[:id]

    POSTS.delete(post)
    COMMENTS.reject! { |c| c[:post_id] == post[:id] }
    status 204
  end

  # Comment routes
  post '/api/posts/:id/comments' do
    require_auth!
    post = find_post(params[:id])
    body = params[:body]
    halt 400, { error: "Comment body required" }.to_json if body.nil?

    comment = {
      id: COMMENTS.map { |c| c[:id] }.max.to_i + 1,
      post_id: post[:id],
      body: body,
      author_email: current_user[:email],
      created_at: Time.now.to_i
    }
    COMMENTS << comment
    post[:comments_count] += 1

    json_response(comment, 201)
  end

  # HTML pages
  get '/' do
    content_type :html
    <<~HTML
      <h1>Blog API</h1>
      <ul>
        <li><a href="/api/posts">Posts (JSON)</a></li>
        <li>POST /api/register - Register</li>
        <li>POST /api/login - Login</li>
        <li>POST /api/posts - Create post (auth required)</li>
      </ul>
    HTML
  end
RUBY

File.write(File.join(project_dir, "app.rb"), app_code)

test_code = <<~'RUBY'
  $LOAD_PATH.unshift File.expand_path(".", __dir__)
  ENV['RACK_ENV'] = 'test'
  require 'rack/test'
  require_relative 'app'
  require 'json'

  session = Rack::Test::Session.new(Rack::MockSession.new(Sinatra::Application))

  puts "=== Blog API Test ==="

  puts "\n--- Register user ---"
  session.post "/api/register", { email: "alice@example.com", password: "secret123" }
  puts "#{session.last_response.status}: #{session.last_response.body}"

  puts "\n--- Register second user ---"
  session.post "/api/register", { email: "bob@example.com", password: "password" }
  puts "#{session.last_response.status}: #{session.last_response.body}"

  puts "\n--- Get current user ---"
  session.get "/api/me"
  puts "#{session.last_response.status}: #{session.last_response.body}"

  puts "\n--- Create post (as Bob, last registered) ---"
  session.post "/api/posts", { title: "My First Post", body: "Hello world!" }
  puts "#{session.last_response.status}: #{session.last_response.body}"
  post_data = JSON.parse(session.last_response.body)

  puts "\n--- List posts ---"
  session.get "/api/posts"
  puts "#{session.last_response.status}: #{session.last_response.body}"

  puts "\n--- Add comment ---"
  session.post "/api/posts/#{post_data['id']}/comments", { body: "Great post!" }
  puts "#{session.last_response.status}: #{session.last_response.body}"

  puts "\n--- Logout ---"
  session.post "/api/logout"
  puts "#{session.last_response.status}: #{session.last_response.body}"

  puts "\n--- Try to create post without auth ---"
  session.post "/api/posts", { title: "No auth", body: "Should fail" }
  puts "#{session.last_response.status}: #{session.last_response.body}"

  puts "\n--- Login as Bob ---"
  session.post "/api/login", { email: "bob@example.com", password: "password" }
  puts "#{session.last_response.status}: #{session.last_response.body}"

  puts "\n--- Bob tries to edit post ---"
  session.put "/api/posts/#{post_data['id']}", { title: "Hacked" }
  puts "#{session.last_response.status}: #{session.last_response.body}"

  puts "\n--- Alice login and try to edit Bob's post ---"
  session.post "/api/login", { email: "alice@example.com", password: "secret123" }
  session.put "/api/posts/#{post_data['id']}", { title: "Alice edit" }
  puts "#{session.last_response.status}: #{session.last_response.body}"

  puts "\nPROJECT-COMPLETE"
RUBY

File.write(File.join(project_dir, "test_app.rb"), test_code)

system("C:/Ruby34-x64/bin/ruby.exe test_app.rb", chdir: project_dir)

puts "\nCleaning up..."
FileUtils.rm_rf(project_dir)
