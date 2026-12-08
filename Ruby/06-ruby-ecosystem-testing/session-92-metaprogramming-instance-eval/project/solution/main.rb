# پاسخ پروژه جلسه ۹۲ — Config DSL
puts "=== Config DSL Project ==="

class ConfigDSL
  def self.define(name, &block)
    klass = Class.new do
      class << self
        attr_accessor :validations

        def inherited(subclass)
          subclass.validations = []
          super
        end
      end

      @validations = []

      class << self
        def validate(&check)
          @validations << check
        end

        def validations
          @validations
        end
      end

      def valid?
        self.class.validations.all? do |check|
          instance_exec(&check)
        end
      end

      def to_h
        instance_variables.each_with_object({}) do |var, hash|
          key = var.to_s.delete("@").to_sym
          hash[key] = instance_variable_get(var)
        end
      end
    end

    klass.class_eval(&block) if block
    Object.const_set(name, klass)
    klass
  end
end

# Database config
ConfigDSL.define(:DatabaseConfig) do
  attr_accessor :host, :port, :name

  validate { !host.nil? && !host.empty? }
  validate { port.is_a?(Integer) && port > 0 && port <= 65535 }
end

# Server config
ConfigDSL.define(:ServerConfig) do
  attr_accessor :host, :port, :workers

  validate { host && !host.empty? }
  validate { port > 0 }
end

puts "--- Database Config ---"
db = DatabaseConfig.new
db.host = "localhost"
db.port = 5432
db.name = "mydb"
puts "Valid: #{db.valid?}"
puts "to_h: #{db.to_h.inspect}"

puts "\n--- Invalid config ---"
db2 = DatabaseConfig.new
db2.host = ""
db2.port = 0
puts "Valid: #{db2.valid?}"

puts "\n--- Server Config ---"
server = ServerConfig.new
server.host = "0.0.0.0"
server.port = 3000
server.workers = 4
puts "Valid: #{server.valid?}"
puts "to_h: #{server.to_h.inspect}"

puts "\n--- Const check ---"
puts "DatabaseConfig defined: #{defined?(DatabaseConfig)}"
puts "ServerConfig defined: #{defined?(ServerConfig)}"

puts "\nPROJECT-COMPLETE"
