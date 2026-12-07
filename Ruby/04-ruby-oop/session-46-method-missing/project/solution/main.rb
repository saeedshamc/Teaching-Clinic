# پروژهٔ جلسه ۴۶ — Dynamic API Client Solution
puts "=== Dynamic API Client ==="

# API client with method_missing
class APIClient
  def initialize(base_url, api_key)
    @base_url = base_url
    @api_key = api_key
    @endpoints = {}
  end

  def register_endpoint(name, path, method = :get)
    @endpoints[name] = {path: path, method: method}
  end

  def method_missing(name, *args)
    endpoint_name = name.to_s.sub(/^(get|post|put|delete)_/, '')
    http_method = $1&.upcase&.to_sym || :get

    if @endpoints.key?(endpoint_name.to_sym)
      endpoint = @endpoints[endpoint_name.to_sym]
      make_request(http_method || endpoint[:method], endpoint[:path], args.first)
    else
      super
    end
  end

  def respond_to_missing?(name, include_private = false)
    endpoint_name = name.to_s.sub(/^(get|post|put|delete)_/, '')
    @endpoints.key?(endpoint_name.to_sym) || super
  end

  private

  def make_request(method, path, params = {})
    puts "  #{method} #{@base_url}#{path}"
    puts "  Params: #{params.inspect}" unless params.empty?
    puts "  Auth: #{@api_key}"
    {status: 200, data: "response"}
  end
end

# DSL for API configuration
class APIConfig
  def initialize
    @config = {}
  end

  def method_missing(name, *args, &block)
    if block_given?
      @config[name] = APIConfig.new
      @config[name].instance_eval(&block)
    elsif args.empty?
      @config[name]
    else
      @config[name] = args.first
    end
  end

  def respond_to_missing?(name, include_private = false)
    true
  end
end

# Query builder
class QueryBuilder
  def initialize
    @filters = []
    @sort = nil
    @limit = nil
  end

  def method_missing(name, *args)
    if name.to_s =~ /^where_(\w+)$/
      @filters << {field: $1, value: args.first}
      self
    elsif name.to_s =~ /^order_by_(\w+)$/
      @sort = {field: $1, direction: args.first || :asc}
      self
    elsif name.to_s =~ /^limit_(\d+)$/
      @limit = args.first
      self
    else
      super
    end
  end

  def respond_to_missing?(name, include_private = false)
    name.to_s =~ /^(where|order_by|limit)_/ || super
  end

  def build
    {
      filters: @filters,
      sort: @sort,
      limit: @limit
    }
  end
end

# Test API client
puts "API Client:"
client = APIClient.new("https://api.example.com", "secret_key")

client.register_endpoint(:users, "/users", :get)
client.register_endpoint(:create_user, "/users", :post)
client.register_endpoint(:posts, "/posts", :get)

puts "\nMaking requests:"
client.get_users({page: 1})
client.post_create_user({name: "Alice", email: "alice@example.com"})
client.get_posts({limit: 10})

puts "\nrespond_to checks:"
puts "  respond_to?(:get_users): #{client.respond_to?(:get_users)}"
puts "  respond_to?(:post_create_user): #{client.respond_to?(:post_create_user)}"
puts "  respond_to?(:unknown): #{client.respond_to?(:unknown)}"

# Test DSL config
puts "\nAPI Configuration:"
config = APIConfig.new
config.endpoints do
  users "/api/users"
  posts "/api/posts"
end
config.auth do
  type "bearer"
  token "abc123"
end

puts "  Users endpoint: #{config.endpoints.users}"
puts "  Auth type: #{config.auth.type}"

# Test query builder
puts "\nQuery Builder:"
query = QueryBuilder.new
query.where_name("Alice").where_age(30).order_by_name(:desc).limit_10
puts "  #{query.build.inspect}"

puts "\nPROJECT-COMPLETE"
