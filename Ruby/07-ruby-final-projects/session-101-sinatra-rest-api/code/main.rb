# جلسه ۱۰۱ — کد دمو: REST API با Sinatra
require 'sinatra/base'
require 'json'
require 'rack/test'

puts "=== REST API with Sinatra ==="

# In-memory store
class Store
  class << self
    def items
      @items ||= {}
    end

    def reset
      @items = {}
    end
  end
end

# Sinatra app
class ApiApp < Sinatra::Base
  set :show_exceptions, false
  set :raise_errors, true
  set :host_authorization, permitted_hosts: ["example.org", "localhost", "127.0.0.1"]

  before do
    content_type :json
  end

  # Error handlers
  error Sinatra::NotFound do
    { error: "Not found" }.to_json
  end

  error do
    { error: env['sinatra.error'].message }.to_json
  end

  # GET /items
  get "/items" do
    items = Store.items.values
    { items: items, count: items.length }.to_json
  end

  # GET /items/:id
  get "/items/:id" do
    item = Store.items[params[:id]]
    halt 404, { error: "Item not found" }.to_json unless item
    item.to_json
  end

  # POST /items
  post "/items" do
    data = JSON.parse(request.body.read) rescue {}

    name = data["name"]
    price = data["price"]

    halt 422, { error: "name is required" }.to_json if name.nil? || name.empty?
    halt 422, { error: "price must be a number" }.to_json unless price.is_a?(Numeric)

    id = SecureRandom.uuid
    item = { id: id, name: name, price: price, created_at: Time.now.iso8601 }
    Store.items[id] = item

    status 201
    item.to_json
  end

  # PUT /items/:id
  put "/items/:id" do
    item = Store.items[params[:id]]
    halt 404, { error: "Item not found" }.to_json unless item

    data = JSON.parse(request.body.read) rescue {}
    item["name"] = data["name"] if data["name"]
    item["price"] = data["price"] if data["price"]
    item["updated_at"] = Time.now.iso8601

    item.to_json
  end

  # DELETE /items/:id
  delete "/items/:id" do
    item = Store.items.delete(params[:id])
    halt 404, { error: "Item not found" }.to_json unless item
    { deleted: true, id: params[:id] }.to_json
  end

  # Health check
  get "/health" do
    { status: "ok", timestamp: Time.now.iso8601 }.to_json
  end
end

# Test with Rack::Test
require 'rack/test'
include Rack::Test::Methods

def app
  ApiApp
end

puts "\n--- Testing API ---"
Store.reset

puts "\n1. GET /health"
get "/health"
puts "Status: #{last_response.status}"
puts "Body: #{last_response.body}"

puts "\n2. GET /items (empty)"
get "/items"
puts "Status: #{last_response.status}"
puts "Body: #{last_response.body}"

puts "\n3. POST /items"
post "/items", JSON.generate({ name: "Laptop", price: 999.99 }), "CONTENT_TYPE" => "application/json"
puts "Status: #{last_response.status}"
item1 = JSON.parse(last_response.body)
puts "Created: #{item1['name']} - $#{item1['price']}"

puts "\n4. POST /items (invalid)"
post "/items", JSON.generate({ name: "" }), "CONTENT_TYPE" => "application/json"
puts "Status: #{last_response.status}"
puts "Body: #{last_response.body}"

puts "\n5. GET /items/:id"
get "/items/#{item1['id']}"
puts "Status: #{last_response.status}"
puts "Body: #{last_response.body}"

puts "\n6. PUT /items/:id"
put "/items/#{item1['id']}", JSON.generate({ price: 899.99 }), "CONTENT_TYPE" => "application/json"
puts "Status: #{last_response.status}"
puts "Body: #{last_response.body}"

puts "\n7. GET /items (with item)"
get "/items"
puts "Status: #{last_response.status}"
puts "Body: #{last_response.body}"

puts "\n8. DELETE /items/:id"
delete "/items/#{item1['id']}"
puts "Status: #{last_response.status}"
puts "Body: #{last_response.body}"

puts "\n9. GET /items/:id (deleted)"
get "/items/#{item1['id']}"
puts "Status: #{last_response.status}"
puts "Body: #{last_response.body}"

puts "\nAPI DEMO OK"
