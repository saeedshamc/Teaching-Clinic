# پروژهٔ جلسه ۴۳ — Plugin Architecture Solution
puts "=== Plugin Architecture ==="

# Core mixins
module Loggable
  def log(message)
    puts "  [#{Time.now.strftime('%H:%M:%S')}] #{self.class}: #{message}"
  end
end

module Identifiable
  @@counter = 0

  def id
    @id ||= "#{self.class.name}_#{@@counter += 1}"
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

  def respond_to_missing?(name, include_private = false)
    name.to_s.end_with?("=") || config.key?(name) || super
  end
end

module Lifecycle
  def initialize
    @initialized = false
    @destroyed = false
  end

  def setup
    @initialized = true
    log "Setup complete" if respond_to?(:log)
  end

  def teardown
    @destroyed = true
    log "Teardown complete" if respond_to?(:log)
  end

  def alive?
    @initialized && !@destroyed
  end
end

# Plugin base
class Plugin
  include Loggable
  include Identifiable
  include Configurable
  include Lifecycle

  def initialize(name)
    @name = name
    super()
    configure do
      self.enabled = true
      self.priority = 0
    end
  end

  def name
    @name
  end

  def run
    log "Running #{name}"
  end
end

# Specific plugins
class AuthPlugin < Plugin
  def initialize
    super("Auth")
    configure do
      self.token_expiry = 3600
    end
  end

  def run
    super
    log "Authenticating user..."
  end
end

class LoggingPlugin < Plugin
  def initialize
    super("Logging")
    configure do
      self.level = "info"
      self.file = "app.log"
    end
  end

  def run
    super
    log "Writing to #{config[:file]}"
  end
end

class CachePlugin < Plugin
  def initialize
    super("Cache")
    configure do
      self.ttl = 300
      self.max_size = 1000
    end
  end

  def run
    super
    log "Cache TTL: #{config[:ttl]}s"
  end
end

# Plugin manager
class PluginManager
  include Loggable

  def initialize
    @plugins = []
  end

  def register(plugin)
    @plugins << plugin
    plugin.setup
    log "Registered plugin: #{plugin.name}"
  end

  def run_all
    @plugins.each do |plugin|
      plugin.run if plugin.alive?
    end
  end

  def teardown_all
    @plugins.each(&:teardown)
  end
end

# Test system
puts "Plugin Architecture:"

manager = PluginManager.new

plugins = [
  AuthPlugin.new,
  LoggingPlugin.new,
  CachePlugin.new
]

plugins.each { |p| manager.register(p) }

puts "\nRunning plugins:"
manager.run_all

puts "\nTeardown:"
manager.teardown_all

puts "\nPlugin IDs:"
plugins.each { |p| puts "  #{p.name}: #{p.id}" }

puts "\nPROJECT-COMPLETE"
