# پاسخ پروژه جلسه ۱۰۱ — REST API با Sinatra
require 'sinatra/base'
require 'json'
require 'securerandom'
require 'rack/test'

puts "=== REST API Project ==="

# ─── Store ───
class Store
  class << self
    def tasks
      @tasks ||= {}
    end

    def comments
      @comments ||= Hash.new { |h, k| h[k] = [] }
    end

    def reset
      @tasks = {}
      @comments = Hash.new { |h, k| h[k] = [] }
    end
  end
end

# ─── Sinatra App ───
class TasksApi < Sinatra::Base
  set :show_exceptions, false
  set :raise_errors, true
  set :host_authorization, permitted_hosts: ["example.org", "localhost", "127.0.0.1"]

  before do
    content_type :json
  end

  error Sinatra::NotFound do
    { error: "Not found" }.to_json
  end

  error do
    { error: env['sinatra.error'].message }.to_json
  end

  # ─── Tasks CRUD ───

  get "/tasks" do
    tasks = Store.tasks.values
    { tasks: tasks, count: tasks.length }.to_json
  end

  get "/tasks/:id" do
    task = Store.tasks[params[:id]]
    halt 404, { error: "Task not found" }.to_json unless task
    task.to_json
  end

  post "/tasks" do
    data = JSON.parse(request.body.read) rescue {}

    title = data["title"]
    description = data["description"] || ""

    halt 422, { error: "title is required" }.to_json if title.nil? || title.empty?

    id = SecureRandom.uuid
    task = {
      id: id,
      title: title,
      description: description,
      status: "pending",
      priority: data["priority"] || "medium",
      created_at: Time.now.iso8601,
      updated_at: Time.now.iso8601
    }
    Store.tasks[id] = task

    status 201
    task.to_json
  end

  put "/tasks/:id" do
    task = Store.tasks[params[:id]]
    halt 404, { error: "Task not found" }.to_json unless task

    data = JSON.parse(request.body.read) rescue {}
    task["title"] = data["title"] if data["title"]
    task["description"] = data["description"] if data.key?("description")
    task["status"] = data["status"] if data["status"]
    task["priority"] = data["priority"] if data["priority"]
    task["updated_at"] = Time.now.iso8601

    task.to_json
  end

  delete "/tasks/:id" do
    task = Store.tasks.delete(params[:id])
    halt 404, { error: "Task not found" }.to_json unless task
    Store.comments.delete(params[:id])
    { deleted: true, id: params[:id] }.to_json
  end

  # ─── Comments ───

  get "/tasks/:id/comments" do
    task = Store.tasks[params[:id]]
    halt 404, { error: "Task not found" }.to_json unless task

    comments = Store.comments[params[:id]] || []
    { comments: comments, count: comments.length }.to_json
  end

  post "/tasks/:id/comments" do
    task = Store.tasks[params[:id]]
    halt 404, { error: "Task not found" }.to_json unless task

    data = JSON.parse(request.body.read) rescue {}
    body = data["body"]

    halt 422, { error: "body is required" }.to_json if body.nil? || body.empty?

    comment = {
      id: SecureRandom.uuid,
      task_id: params[:id],
      body: body,
      author: data["author"] || "anonymous",
      created_at: Time.now.iso8601
    }

    Store.comments[params[:id]] << comment
    status 201
    comment.to_json
  end

  # ─── Health ───

  get "/health" do
    { status: "ok", timestamp: Time.now.iso8601 }.to_json
  end
end

# ─── Tests ───
include Rack::Test::Methods

def app
  TasksApi
end

puts "\n--- API Tests ---"
Store.reset

# Health
get "/health"
puts "GET /health → #{last_response.status}"

# Create task
post "/tasks", JSON.generate({ title: "Write tests", description: "Add RSpec tests", priority: "high" }), "CONTENT_TYPE" => "application/json"
task = JSON.parse(last_response.body)
puts "POST /tasks → #{last_response.status} | #{task['title']}"

# List tasks
get "/tasks"
puts "GET /tasks → #{last_response.status} | #{JSON.parse(last_response.body)['count']} tasks"

# Get task
get "/tasks/#{task['id']}"
puts "GET /tasks/:id → #{last_response.status}"

# Update task
put "/tasks/#{task['id']}", JSON.generate({ status: "done" }), "CONTENT_TYPE" => "application/json"
updated = JSON.parse(last_response.body)
puts "PUT /tasks/:id → #{last_response.status} | status: #{updated['status']}"

# Add comment
post "/tasks/#{task['id']}/comments", JSON.generate({ body: "Great work!", author: "Alice" }), "CONTENT_TYPE" => "application/json"
comment = JSON.parse(last_response.body)
puts "POST /tasks/:id/comments → #{last_response.status}"

# List comments
get "/tasks/#{task['id']}/comments"
puts "GET /tasks/:id/comments → #{last_response.status} | #{JSON.parse(last_response.body)['count']} comments"

# Invalid create
post "/tasks", JSON.generate({}), "CONTENT_TYPE" => "application/json"
puts "POST /tasks (invalid) → #{last_response.status}"

# Not found
get "/tasks/nonexistent"
puts "GET /tasks/nonexistent → #{last_response.status}"

# Delete
second_post = JSON.generate({ title: "Task 2" })
post "/tasks", second_post, "CONTENT_TYPE" => "application/json"
task2 = JSON.parse(last_response.body)
delete "/tasks/#{task2['id']}"
puts "DELETE /tasks/:id → #{last_response.status}"

puts "\nPROJECT-COMPLETE"
