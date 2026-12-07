# پروژهٔ جلسه ۴۵ — Service Registry Solution
puts "=== Service Registry ==="

# Service base class
class Service
  @services = {}

  class << self
    def register(name, klass)
      @services[name] = klass
      puts "  Registered: #{name} -> #{klass}"
    end

    def get(name)
      @services[name]
    end

    def all
      @services.keys
    end

    def create(name, *args)
      klass = get(name)
      raise "Service not found: #{name}" unless klass
      klass.new(*args)
    end
  end

  attr_reader :name, :config

  def initialize(name, config = {})
    @name = name
    @config = config
    @started = false
  end

  def start
    @started = true
    puts "  #{name} started"
  end

  def stop
    @started = false
    puts "  #{name} stopped"
  end

  def running?
    @started
  end
end

# Specific services
class DatabaseService < Service
  def initialize(name = "Database", config = {})
    super
    @config[:host] ||= "localhost"
    @config[:port] ||= 5432
  end

  def query(sql)
    puts "  Executing: #{sql}"
  end
end

class CacheService < Service
  def initialize(name = "Cache", config = {})
    super
    @config[:ttl] ||= 300
  end

  def get(key)
    "cached_#{key}"
  end
end

class AuthService < Service
  def initialize(name = "Auth", config = {})
    super
    @config[:token_expiry] ||= 3600
  end

  def authenticate(user, password)
    puts "  Authenticating #{user}"
    true
  end
end

# Config singleton
class Config
  @instance = nil

  class << self
    def instance
      @instance ||= new
    end
  end

  def initialize
    @settings = {
      environment: :development,
      log_level: :info,
      max_connections: 100
    }
  end

  def [](key)
    @settings[key]
  end

  def []=(key, value)
    @settings[key] = value
  end
end

# Register services
puts "Service Registry:"
Service.register(:database, DatabaseService)
Service.register(:cache, CacheService)
Service.register(:auth, AuthService)

puts "\nAvailable services: #{Service.all.inspect}"

# Create and start services
puts "\nCreating services:"
db = Service.create(:database, "MyDB", {host: "prod.db.com"})
cache = Service.create(:cache)
auth = Service.create(:auth)

puts "\nStarting services:"
db.start
cache.start
auth.start

puts "\nUsing services:"
db.query("SELECT * FROM users")
puts "  Cache: #{cache.get(:user_1)}"
puts "  Auth: #{auth.authenticate("admin", "password")}"

puts "\nStopping services:"
db.stop
cache.stop
auth.stop

puts "\nConfig:"
Config.instance[:environment] = :production
puts "  Environment: #{Config.instance[:environment]}"
puts "  Log level: #{Config.instance[:log_level]}"

puts "\nPROJECT-COMPLETE"
