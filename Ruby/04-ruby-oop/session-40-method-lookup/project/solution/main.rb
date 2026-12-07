# پروژهٔ جلسه ۴۰ — Plugin System Solution
puts "=== Plugin System ==="

class PluginManager
  def initialize
    @plugins = {}
  end

  def register_plugin(name, plugin_class)
    @plugins[name] = plugin_class.new
    puts "  Registered plugin: #{name}"
  end

  def execute(plugin_name, action, *args)
    plugin = @plugins[plugin_name]
    unless plugin
      puts "  Plugin not found: #{plugin_name}"
      return
    end

    method_name = "#{action}"
    if plugin.respond_to?(method_name)
      plugin.send(method_name, *args)
    else
      puts "  Action not found: #{plugin_name}.#{action}"
    end
  end

  def list_plugins
    @plugins.each do |name, plugin|
      methods = plugin.public_methods(false) - [:initialize]
      puts "  #{name}: #{methods.join(", ")}"
    end
  end
end

class LoggerPlugin
  def initialize
    @logs = []
  end

  def info(message)
    @logs << "INFO: #{message}"
    puts "  [INFO] #{message}"
  end

  def error(message)
    @logs << "ERROR: #{message}"
    puts "  [ERROR] #{message}"
  end

  def get_logs
    @logs
  end
end

class DatabasePlugin
  def initialize
    @connected = false
  end

  def connect(host, port)
    @connected = true
    puts "  Connected to #{host}:#{port}"
  end

  def disconnect
    @connected = false
    puts "  Disconnected"
  end

  def query(sql)
    puts "  Executing: #{sql}"
  end

  def status
    @connected ? "Connected" : "Disconnected"
  end
end

# Create plugin manager
manager = PluginManager.new

# Register plugins
manager.register_plugin(:logger, LoggerPlugin)
manager.register_plugin(:database, DatabasePlugin)

# List plugins
puts "\nAvailable plugins:"
manager.list_plugins

# Execute plugin actions
puts "\nExecuting actions:"
manager.execute(:logger, :info, "Application started")
manager.execute(:logger, :error, "Database connection failed")
manager.execute(:database, :connect, "localhost", 5432)
manager.execute(:database, :query, "SELECT * FROM users")
manager.execute(:database, :status)

# Test missing plugin
puts "\nMissing plugin test:"
manager.execute(:nonexistent, :action)

# Test missing action
puts "\nMissing action test:"
manager.execute(:logger, :nonexistent)

puts "\nPROJECT-COMPLETE"
