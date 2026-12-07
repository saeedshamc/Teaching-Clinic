# پروژهٔ جلسه ۴۲ — Middleware System Solution
puts "=== Middleware System ==="

# Middleware modules
module LoggingMiddleware
  def call(env)
    puts "  [LOG] #{env[:request]}"
    super
  end
end

module TimingMiddleware
  def call(env)
    start = Time.now
    result = super
    puts "  [TIME] #{(Time.now - start).round(3)}s"
    result
  end
end

module CacheMiddleware
  def call(env)
    key = env[:request]
    @cache ||= {}
    if @cache.key?(key)
      puts "  [CACHE] Hit: #{key}"
      return @cache[key]
    end
    puts "  [CACHE] Miss: #{key}"
    result = super
    @cache[key] = result
    result
  end
end

module AuthMiddleware
  def call(env)
    unless env[:authenticated]
      puts "  [AUTH] Unauthorized"
      return {status: 401, body: "Unauthorized"}
    end
    puts "  [AUTH] Authorized"
    super
  end
end

# Base app
class App
  def call(env)
    puts "  [APP] Processing #{env[:request]}"
    {status: 200, body: "OK"}
  end
end

# Middleware stack
class MiddlewareStack
  def initialize(app)
    @app = app
  end

  def use(middleware)
    @app = middleware.new(@app) if middleware.is_a?(Class)
    @app
  end

  def call(env)
    @app.call(env)
  end
end

# Simple middleware pattern with prepend
class BaseApp
  def call(env)
    puts "  [BASE] Processing #{env[:request]}"
    {status: 200, body: "OK"}
  end
end

# Create app with middleware
puts "Middleware stack:"
app = BaseApp.new
app.extend(LoggingMiddleware)
app.extend(TimingMiddleware)
app.extend(CacheMiddleware)

# Test requests
puts "\nRequest 1:"
app.call({request: "GET /users", authenticated: true})

puts "\nRequest 2 (same):"
app.call({request: "GET /users", authenticated: true})

puts "\nRequest 3 (different):"
app.call({request: "GET /posts", authenticated: true})

# Auth middleware test
puts "\nAuth test:"
app2 = BaseApp.new
app2.extend(AuthMiddleware)
app2.call({request: "GET /admin", authenticated: false})
app2.call({request: "GET /admin", authenticated: true})

puts "\nPROJECT-COMPLETE"
