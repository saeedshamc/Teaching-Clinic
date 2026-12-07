# پروژهٔ جلسه ۴۱ — Modular Framework Solution
puts "=== Modular Framework ==="

# Core modules
module Loggable
  def log(message)
    puts "  [LOG] #{self.class}: #{message}"
  end

  def log_error(message)
    puts "  [ERROR] #{self.class}: #{message}"
  end
end

module Timestampable
  def timestamp
    @timestamp ||= Time.now
  end

  def age
    Time.now - timestamp
  end
end

module Identifiable
  @@id_counter = 0

  def id
    @id ||= "#{self.class.name}_#{@@id_counter += 1}"
  end
end

module Configurable
  def configure(&block)
    @config ||= {}
    instance_eval(&block) if block
  end

  def config
    @config ||= {}
  end

  def method_missing(name, *args)
    if name.to_s.end_with?("=")
      config[name.to_s.chomp("=").to_sym] = args.first
    else
      config[name]
    end
  end
end

# Base class with modules
class Application
  include Loggable
  include Timestampable
  include Identifiable
  include Configurable

  def initialize(name)
    @name = name
    configure do
      self.debug = false
      self.version = "1.0"
    end
  end

  def run
    log "Starting #{@name} v#{config[:version]}"
    yield if block_given?
    log "Finished #{@name}"
  end
end

# Specific applications
class WebApp < Application
  def initialize(name)
    super
    configure do
      self.port = 3000
      self.host = "localhost"
    end
  end

  def start_server
    log "Server starting on #{config[:host]}:#{config[:port]}"
  end
end

class APIApp < Application
  def initialize(name)
    super
    configure do
      self.api_version = "v1"
      self.rate_limit = 100
    end
  end

  def handle_request(endpoint)
    log "Handling #{config[:api_version]} request: #{endpoint}"
  end
end

# Test applications
puts "Application instances:"
web_app = WebApp.new("MyWebApp")
api_app = APIApp.new("MyAPI")

puts "\nWebApp:"
web_app.start_server
web_app.run { puts "  Processing requests..." }
puts "  ID: #{web_app.id}"
puts "  Age: #{web_app.age.round(2)}s"

puts "\nAPIApp:"
api_app.handle_request("/users")
api_app.handle_request("/posts")
api_app.run
puts "  ID: #{api_app.id}"

# Module hooks demo
puts "\nModule hooks:"
module AutoSetup
  def self.included(base)
    puts "  #{base} included AutoSetup"
    base.extend(ClassMethods)
  end

  module ClassMethods
    def auto_configure
      puts "  Auto-configured #{self}"
    end
  end
end

class Plugin
  include AutoSetup
end

Plugin.auto_configure

puts "\nPROJECT-COMPLETE"
