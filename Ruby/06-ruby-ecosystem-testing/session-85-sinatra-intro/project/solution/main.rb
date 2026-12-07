# پروژهٔ جلسه ۸۵ — Task Management API Solution
require 'fileutils'

puts "=== Task Management API with Sinatra ==="

project_dir = File.join(Dir.pwd, "task_api_project")
FileUtils.mkdir_p(File.join(project_dir, "views"))

# app.rb
app_code = <<~'RUBY'
  require 'sinatra'
  require 'json'

  # In-memory task store
  TASKS = []
  NEXT_ID = 1

  helpers do
    def json_response(data, status_code = 200)
      status status_code
      content_type :json
      data.to_json
    end

    def find_task(id)
      task = TASKS.find { |t| t[:id] == id.to_i }
      halt 404, { error: "Task not found" }.to_json unless task
      task
    end
  end

  # Health check
  get '/health' do
    json_response({ status: "ok", tasks_count: TASKS.size })
  end

  # List all tasks
  get '/tasks' do
    status_filter = params[:status]
    tasks = status_filter ? TASKS.select { |t| t[:status] == status_filter } : TASKS
    json_response(tasks)
  end

  # Get single task
  get '/tasks/:id' do
    json_response(find_task(params[:id]))
  end

  # Create task
  post '/tasks' do
    title = params[:title]
    halt 400, { error: "Title is required" }.to_json if title.nil? || title.empty?

    task = {
      id: NEXT_ID,
      title: title,
      description: params[:description] || "",
      status: params[:status] || "pending",
      created_at: Time.now.iso8601
    }
    TASKS << task
    NEXT_ID += 1

    json_response(task, 201)
  end

  # Update task
  put '/tasks/:id' do
    task = find_task(params[:id])

    task[:title] = params[:title] if params[:title]
    task[:description] = params[:description] if params[:description]
    task[:status] = params[:status] if params[:status]
    task[:updated_at] = Time.now.iso8601

    json_response(task)
  end

  # Delete task
  delete '/tasks/:id' do
    task = find_task(params[:id])
    TASKS.delete(task)
    status 204
  end
RUBY

File.write(File.join(project_dir, "app.rb"), app_code)

# test_app.rb
test_code = <<~'RUBY'
  $LOAD_PATH.unshift File.expand_path(".", __dir__)
  ENV['RACK_ENV'] = 'test'
  require_relative 'app'
  require 'rack/mock'
  require 'json'

  app = Sinatra::Application
  mock = Rack::MockRequest.new(app)

  puts "=== Testing Task API ==="

  puts "\n--- Health check ---"
  res = mock.get("/health")
  puts "#{res.status}: #{res.body}"

  puts "\n--- Create task ---"
  res = mock.post("/tasks", params: { title: "Buy groceries", description: "Milk, eggs, bread" })
  puts "#{res.status}: #{res.body}"
  task1 = JSON.parse(res.body)

  puts "\n--- Create another task ---"
  res = mock.post("/tasks", params: { title: "Write report", status: "in_progress" })
  puts "#{res.status}: #{res.body}"

  puts "\n--- List all tasks ---"
  res = mock.get("/tasks")
  puts "#{res.status}: #{res.body}"

  puts "\n--- Filter by status ---"
  res = mock.get("/tasks?status=pending")
  puts "#{res.status}: #{res.body}"

  puts "\n--- Get single task ---"
  res = mock.get("/tasks/1")
  puts "#{res.status}: #{res.body}"

  puts "\n--- Update task ---"
  res = mock.put("/tasks/1", params: { status: "completed" })
  puts "#{res.status}: #{res.body}"

  puts "\n--- Task not found ---"
  res = mock.get("/tasks/999")
  puts "#{res.status}: #{res.body}"

  puts "\n--- Missing title ---"
  res = mock.post("/tasks", params: { description: "no title" })
  puts "#{res.status}: #{res.body}"

  puts "\n--- Delete task ---"
  res = mock.delete("/tasks/2")
  puts "#{res.status}"

  puts "\n--- List after delete ---"
  res = mock.get("/tasks")
  puts "#{res.status}: #{res.body}"

  puts "\nPROJECT-COMPLETE"
RUBY

File.write(File.join(project_dir, "test_app.rb"), test_code)

system("C:/Ruby34-x64/bin/ruby.exe test_app.rb", chdir: project_dir)

puts "\nCleaning up..."
FileUtils.rm_rf(project_dir)
