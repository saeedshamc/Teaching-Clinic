# پروژهٔ جلسه ۵۳ — Middleware Pipeline Solution
puts "=== Middleware Pipeline ==="

# Base HTTP client
class HTTPClient
  def initialize(base_url)
    @base_url = base_url
  end

  def get(endpoint, params = {})
    query = params.map { |k, v| "#{k}=#{v}" }.join("&")
    "GET #{@base_url}#{endpoint}?#{query}"
  end

  def post(endpoint, data = {})
    "POST #{@base_url}#{endpoint} body=#{data.inspect}"
  end
end

# Decorator for logging
class LoggingDecorator
  def initialize(client)
    @client = client
  end

  def get(endpoint, params = {})
    puts "  [LOG] GET #{endpoint} #{params}"
    @client.get(endpoint, params)
  end

  def post(endpoint, data = {})
    puts "  [LOG] POST #{endpoint}"
    @client.post(endpoint, data)
  end
end

# Decorator for caching
class CachingDecorator
  def initialize(client)
    @client = client
    @cache = {}
    @ttl = 60
  end

  def get(endpoint, params = {})
    key = "#{endpoint}?#{params.map { |k, v| "#{k}=#{v}" }.join("&")}"
    return @cache[key][:value] if @cache[key] && @cache[key][:expires] > Time.now
    result = @client.get(endpoint, params)
    @cache[key] = {value: result, expires: Time.now + @ttl}
    result
  end

  def post(endpoint, data = {})
    # don't cache POST
    @client.post(endpoint, data)
  end
end

# Decorator for auth
class AuthDecorator
  def initialize(client, api_key)
    @client = client
    @api_key = api_key
  end

  def get(endpoint, params = {})
    params[:api_key] = @api_key
    @client.get(endpoint, params)
  end

  def post(endpoint, data = {})
    data[:api_key] = @api_key
    @client.post(endpoint, data)
  end
end

# Decorator for rate limiting
class RateLimitDecorator
  def initialize(client, requests_per_second)
    @client = client
    @rps = requests_per_second
    @last_request = Time.now
    @request_times = []
  end

  def get(endpoint, params = {})
    throttle
    @client.get(endpoint, params)
  end

  def post(endpoint, data = {})
    throttle
    @client.post(endpoint, data)
  end

  private

  def throttle
    now = Time.now
    @request_times.reject! { |t| t < now - 1 }
    if @request_times.size >= @rps
      sleep_time = @request_times.first + 1 - now
      sleep(sleep_time) if sleep_time > 0
    end
    @request_times << Time.now
  end
end

# Adapter for legacy API
class LegacyAPIAdapter
  def initialize(client)
    @client = client
  end

  def get_users
    @client.get("/users")
  end

  def create_user(name, email)
    @client.post("/users", {name: name, email: email})
  end

  def get_user(id)
    @client.get("/users/#{id}")
  end
end

# Build middleware stack
puts "Middleware Pipeline:"

client = HTTPClient.new("https://api.example.com")
client = LoggingDecorator.new(client)
client = CachingDecorator.new(client)
client = AuthDecorator.new(client, "secret_key")
client = RateLimitDecorator.new(client, 10)

# Test requests
puts "\nMaking requests:"
puts "  #{client.get("/users", {page: 1})}"
puts "  #{client.get("/users", {page: 1})}"  # cached
puts "  #{client.post("/users", {name: "Alice", email: "alice@example.com"})}"

# Test adapter
puts "\nLegacy API Adapter:"
adapter = LegacyAPIAdapter.new(client)
puts "  #{adapter.get_users}"
puts "  #{adapter.create_user("Bob", "bob@example.com")}"
puts "  #{adapter.get_user(1)}"

puts "\nPROJECT-COMPLETE"
