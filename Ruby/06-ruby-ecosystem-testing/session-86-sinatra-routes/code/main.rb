# جلسه ۸۶ — Sinatra Routes & Params Deep Demo
require 'fileutils'

puts "=== Sinatra Routes & Params Deep Demo ==="

project_dir = File.join(Dir.pwd, "tmp_sinatra2")
FileUtils.mkdir_p(project_dir)

app_code = <<~'RUBY'
  require 'sinatra'
  require 'json'

  # Route patterns
  get '/users/:id' do
    "User ID: #{params[:id]}"
  end

  get '/files/*' do
    "Splat: #{params[:splat].join('/')}"
  end

  get '/download/:file.:ext' do
    "File: #{params[:file]}, Ext: #{params[:ext]}"
  end

  get '/optional/?:format?' do
    "Format: #{params[:format] || 'default'}"
  end

  # params از query string
  get '/search' do
    "Query: #{params[:q]}, Page: #{params[:page] || 1}"
  end

  # params از form
  post '/form' do
    "Name: #{params[:name]}, Email: #{params[:email]}"
  end

  # JSON body
  post '/json' do
    request.body.rewind
    data = JSON.parse(request.body.read)
    "JSON name: #{data['name']}, age: #{data['age']}"
  end

  # before filter
  before do
    headers 'X-Powered-By' => 'Sinatra'
  end

  before '/admin/*' do
    # auth check placeholder
    headers 'X-Admin' => 'true'
  end

  get '/admin/dashboard' do
    "Admin dashboard"
  end

  # redirect
  get '/old' do
    redirect '/new'
  end

  get '/new' do
    "New page"
  end

  # halt
  get '/forbidden' do
    halt 403, "Access denied"
  end

  # error handling
  error 404 do
    "Custom 404: #{request.path_info} not found"
  end

  not_found do
    "Not found handler"
  end

  # content types
  get '/json-response' do
    content_type :json
    { status: "ok", time: Time.now.iso8601 }.to_json
  end

  get '/csv-response' do
    content_type 'text/csv'
    "name,age\nAlice,30\nBob,25"
  end

  # request info
  get '/request-info' do
    "Method: #{request.request_method}, Path: #{request.path_info}, IP: #{request.ip}"
  end
RUBY

File.write(File.join(project_dir, "app.rb"), app_code)

test_code = <<~'RUBY'
  $LOAD_PATH.unshift File.expand_path(".", __dir__)
  ENV['RACK_ENV'] = 'test'
  require_relative 'app'
  require 'rack/mock'

  app = Sinatra::Application
  mock = Rack::MockRequest.new(app)

  puts "=== Route Patterns ==="
  puts mock.get("/users/42").body
  puts mock.get("/files/css/style.css").body
  puts mock.get("/download/report.pdf").body
  puts mock.get("/optional/json").body
  puts mock.get("/optional").body

  puts "\n=== Params ==="
  puts mock.get("/search?q=ruby&page=2").body
  puts mock.post("/form", params: { name: "Alice", email: "a@b.c" }).body
  puts mock.post("/json", input: '{"name":"Bob","age":30}', "CONTENT_TYPE" => "application/json").body

  puts "\n=== Before Filters ==="
  res = mock.get("/admin/dashboard")
  puts "Admin header: #{res["X-Admin"]}, Powered-By: #{res["X-Powered-By"]}"

  puts "\n=== Redirect ==="
  res = mock.get("/old", follow_redirects: false)
  puts "Status: #{res.status}, Location: #{res["Location"]}"

  puts "\n=== Halt ==="
  res = mock.get("/forbidden")
  puts "#{res.status}: #{res.body}"

  puts "\n=== Error Handling ==="
  res = mock.get("/nonexistent")
  puts "#{res.status}: #{res.body}"

  puts "\n=== Content Types ==="
  res = mock.get("/json-response")
  puts "#{res["Content-Type"]}: #{res.body[0..50]}"
  res = mock.get("/csv-response")
  puts "#{res["Content-Type"]}: #{res.body}"

  puts "\n=== Request Info ==="
  puts mock.get("/request-info").body

  puts "\nSESSION86-OK"
RUBY

File.write(File.join(project_dir, "test_app.rb"), test_code)
system("C:/Ruby34-x64/bin/ruby.exe test_app.rb", chdir: project_dir)

FileUtils.rm_rf(project_dir)
puts "\nDone"
