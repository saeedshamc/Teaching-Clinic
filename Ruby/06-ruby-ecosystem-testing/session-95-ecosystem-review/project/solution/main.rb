# پاسخ پروژه جلسه ۹۵ — Mini Ruby Framework
puts "=== Mini Ruby Framework ==="

# Request/Response objects
class Request
  attr_reader :method, :path, :params, :headers

  def initialize(method:, path:, params: {}, headers: {})
    @method = method
    @path = path
    @params = params
    @headers = headers
  end
end

class Response
  attr_accessor :status, :body, :headers

  def initialize(status: 200, body: "", headers: {})
    @status = status
    @body = body
    @headers = headers
  end

  def redirect(url)
    @status = 302
    @headers["Location"] = url
    self
  end

  def json(data)
    @headers["Content-Type"] = "application/json"
    @body = data.to_json
    self
  end
end

require 'json'

# Mini Framework
class MiniApp
  class << self
    attr_accessor :routes, :before_actions

    def inherited(subclass)
      subclass.routes = {}
      subclass.before_actions = []
    end

    def routes
      @routes ||= {}
    end

    def before_actions
      @before_actions ||= []
    end

    def before_action(&block)
      before_actions << block
    end

    def route(method, path, &block)
      handler_name = "handle_#{method.downcase}_#{path.gsub(/[^a-z0-9]/i, '_')}"
      define_method(handler_name, &block)
      routes["#{method.upcase} #{path}"] = handler_name
    end

    def get(path, &block) = route("GET", path, &block)
    def post(path, &block) = route("POST", path, &block)
    def put(path, &block) = route("PUT", path, &block)
    def delete(path, &block) = route("DELETE", path, &block)

    def call(request)
      response = Response.new
      app = new

      # Run before_actions
      before_actions.each do |filter|
        app.instance_exec(request, response, &filter)
      end

      # Find route
      route_key = "#{request.method} #{request.path}"
      handler_name = routes[route_key]

      if handler_name
        result = app.send(handler_name, request, response)
        response.body = result if result.is_a?(String)
      else
        response.status = 404
        response.body = "Not Found"
      end

      response
    end
  end
end

# Sample app
class BlogApp < MiniApp
  before_action do |req, res|
    # Log all requests
    puts "  → #{req.method} #{req.path}"
  end

  get "/" do |req, res|
    "Welcome to Blog!"
  end

  get "/posts" do |req, res|
    res.json([{ id: 1, title: "First Post" }, { id: 2, title: "Second Post" }])
    res
  end

  post "/posts" do |req, res|
    res.status = 201
    res.json({ id: 3, title: req.params[:title], created: true })
    res
  end

  get "/about" do |req, res|
    "About page"
  end
end

puts "\n--- Testing routes ---"

# GET /
req1 = Request.new(method: "GET", path: "/")
res1 = BlogApp.call(req1)
puts "GET / → #{res1.status}: #{res1.body}"

# GET /posts
req2 = Request.new(method: "GET", path: "/posts")
res2 = BlogApp.call(req2)
puts "GET /posts → #{res2.status}: #{res2.body}"

# POST /posts
req3 = Request.new(method: "POST", path: "/posts", params: { title: "New Post" })
res3 = BlogApp.call(req3)
puts "POST /posts → #{res3.status}: #{res3.body}"

# GET /about
req4 = Request.new(method: "GET", path: "/about")
res4 = BlogApp.call(req4)
puts "GET /about → #{res4.status}: #{res4.body}"

# 404
req5 = Request.new(method: "GET", path: "/nonexistent")
res5 = BlogApp.call(req5)
puts "GET /nonexistent → #{res5.status}: #{res5.body}"

puts "\n--- Routes defined ---"
BlogApp.routes.each { |key, handler| puts "  #{key} → #{handler}" }

puts "\n--- Before actions ---"
puts "Count: #{BlogApp.before_actions.length}"

puts "\nREVIEW COMPLETE"
