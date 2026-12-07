# جلسه ۸۵ — Sinatra Demo
# یک Sinatra app می‌سازد و با Rack::MockRequest تست می‌کند (بدون نیاز به سرور)
require 'fileutils'

puts "=== Sinatra Intro Demo ==="

project_dir = File.join(Dir.pwd, "tmp_sinatra")
FileUtils.mkdir_p(File.join(project_dir, "views"))

# app.rb
app_code = <<~'RUBY'
  require 'sinatra'
  require 'json'

  # In-memory data store
  USERS = [
    { id: 1, name: "Alice", email: "alice@example.com" },
    { id: 2, name: "Bob", email: "bob@example.com" }
  ]

  get '/' do
    content_type :html
    <<~HTML
      <h1>Welcome to Sinatra!</h1>
      <ul>
        <li><a href="/users">Users</a></li>
        <li><a href="/hello/Alice">Hello Alice</a></li>
      </ul>
    HTML
  end

  get '/hello/:name' do
    "Hello, #{params[:name]}!"
  end

  get '/users' do
    content_type :json
    USERS.to_json
  end

  get '/users/:id' do
    content_type :json
    user = USERS.find { |u| u[:id] == params[:id].to_i }
    user ? user.to_json : halt(404, { error: "Not found" }.to_json)
  end

  post '/users' do
    content_type :json
    new_user = {
      id: USERS.map { |u| u[:id] }.max + 1,
      name: params[:name],
      email: params[:email]
    }
    USERS << new_user
    status 201
    new_user.to_json
  end

  get '/search' do
    query = params[:q] || ""
    results = USERS.select { |u| u[:name].downcase.include?(query.downcase) }
    content_type :json
    results.to_json
  end
RUBY

File.write(File.join(project_dir, "app.rb"), app_code)

# تست با Rack::MockRequest
puts "--- Testing Sinatra app with Rack::MockRequest ---"

test_code = <<~'RUBY'
  $LOAD_PATH.unshift File.expand_path(".", __dir__)
  ENV['RACK_ENV'] = 'test'
  require_relative 'app'

  require 'rack/mock'
  require 'json'

  app = Sinatra::Application
  mock = Rack::MockRequest.new(app)

  puts "\n--- GET / ---"
  res = mock.get("/")
  puts "Status: #{res.status}"
  puts res.body[0..200]

  puts "\n--- GET /hello/Alice ---"
  res = mock.get("/hello/Alice")
  puts "Status: #{res.status}, Body: #{res.body}"

  puts "\n--- GET /users ---"
  res = mock.get("/users")
  puts "Status: #{res.status}"
  puts JSON.pretty_generate(JSON.parse(res.body))

  puts "\n--- GET /users/1 ---"
  res = mock.get("/users/1")
  puts "Status: #{res.status}, Body: #{res.body}"

  puts "\n--- GET /users/999 ---"
  res = mock.get("/users/999")
  puts "Status: #{res.status}, Body: #{res.body}"

  puts "\n--- POST /users ---"
  res = mock.post("/users", params: { name: "Charlie", email: "charlie@example.com" })
  puts "Status: #{res.status}, Body: #{res.body}"

  puts "\n--- GET /search?q=ali ---"
  res = mock.get("/search?q=ali")
  puts "Status: #{res.status}, Body: #{res.body}"

  puts "\nSESSION85-OK"
RUBY

File.write(File.join(project_dir, "test_app.rb"), test_code)

system("C:/Ruby34-x64/bin/ruby.exe test_app.rb", chdir: project_dir)

FileUtils.rm_rf(project_dir)
puts "\nDone"
