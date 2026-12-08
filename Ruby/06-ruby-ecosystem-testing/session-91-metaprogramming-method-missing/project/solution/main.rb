# پاسخ پروژه جلسه ۹۱ — Dynamic API Client
require 'net/http'
require 'json'
require 'uri'

puts "=== Dynamic API Client ==="

class ApiClient
  def initialize(base_url)
    @base_url = base_url
    @uri = URI(base_url)
  end

  VERBS = %w[get post put delete].freeze

  def method_missing(name, *args, &block)
    parts = name.to_s.split("_")
    verb = parts[0]

    if VERBS.include?(verb) && parts.length > 1
      resource = parts[1..].join("_")

      # آرگومان اول می‌تواند id باشد — در آن صورت resource جمع می‌شود (naive pluralize)
      if args.first.is_a?(Integer)
        plural = resource.end_with?("s") ? resource : "#{resource}s"
        path = "/" + plural.gsub("_", "/") + "/#{args.first}"
        body = args[1]
      else
        path = "/" + resource.gsub("_", "/")
        body = args.first
      end

      make_request(verb.upcase, path, body)
    else
      super
    end
  end

  def respond_to_missing?(name, include_private = false)
    parts = name.to_s.split("_")
    VERBS.include?(parts[0]) && parts.length > 1 || super
  end

  private

  def make_request(method, path, body = nil)
    uri = URI.join(@base_url, path)
    http = Net::HTTP.new(uri.host, uri.port)
    http.use_ssl = uri.scheme == 'https'
    http.open_timeout = 5
    http.read_timeout = 10

    request_class = case method
                    when "GET" then Net::HTTP::Get
                    when "POST" then Net::HTTP::Post
                    when "PUT" then Net::HTTP::Put
                    when "DELETE" then Net::HTTP::Delete
                    end

    request = request_class.new(uri)
    request["Content-Type"] = "application/json"
    request["Accept"] = "application/json"
    request.body = body.to_json if body

    response = http.request(request)

    case response.code.to_i
    when 200..299
      JSON.parse(response.body) rescue response.body
    when 404
      raise "Resource not found: #{path}"
    when 500..599
      raise "Server error: #{response.code}"
    else
      raise "HTTP #{response.code}: #{response.message}"
    end
  rescue Errno::ECONNREFUSED, Net::OpenTimeout, Net::ReadTimeout => e
    raise "Network error: #{e.message}"
  end
end

# برای تست آفلاین، make_request را override می‌کنیم
class FakeApiClient < ApiClient
  def make_request(method, path, body = nil)
    case [method, path]
    when ["GET", "/users"]
      [{ "id" => 1, "name" => "Alice" }, { "id" => 2, "name" => "Bob" }]
    when ["GET", "/users/1"]
      { "id" => 1, "name" => "Alice", "email" => "alice@test.com" }
    when ["POST", "/posts"]
      body.merge("id" => 101)
    else
      raise "Resource not found: #{path}"
    end
  end
end

client = FakeApiClient.new("https://api.example.com")

puts "\n--- GET /users ---"
users = client.get_users
puts "Users count: #{users.length}"
puts "First user: #{users.first['name']}"

puts "\n--- GET /users/1 ---"
user = client.get_user(1)
puts "User: #{user['name']} - #{user['email']}"

puts "\n--- POST /posts ---"
post = client.post_posts({ "title" => "Test Post", "body" => "Body", "userId" => 1 })
puts "Created post ID: #{post['id']}"

puts "\n--- Error handling ---"
begin
  client.get_nonexistent
rescue => e
  puts "Error: #{e.message}"
end

puts "\n--- respond_to? ---"
puts "get_users: #{client.respond_to?(:get_users)}"
puts "post_posts: #{client.respond_to?(:post_posts)}"
puts "delete_users: #{client.respond_to?(:delete_users)}"
puts "unknown_method: #{client.respond_to?(:unknown_method)}"

puts "\nPROJECT-COMPLETE"
