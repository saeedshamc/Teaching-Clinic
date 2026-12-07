# جلسه ۴۴ — Namespaces و Constants Demo
puts "=== Namespaces و Constants ==="

# namespaces with modules
puts "\n--- Namespaces with Modules ---"
module MyApp
  module Models
    class User
      attr_accessor :name
    end
  end

  module Controllers
    class UsersController
      def index
        puts "  Listing users"
      end
    end
  end
end

user = MyApp::Models::User.new
user.name = "Alice"
puts "user name: #{user.name}"

controller = MyApp::Controllers::UsersController.new
controller.index

# constants
puts "\n--- Constants ---"
class Config
  VERSION = "1.0.0"
  MAX_USERS = 1000
  DEFAULT_TIMEOUT = 30
end

puts "VERSION: #{Config::VERSION}"
puts "MAX_USERS: #{Config::MAX_USERS}"
puts "DEFAULT_TIMEOUT: #{Config::DEFAULT_TIMEOUT}"

# constant reassignment warning
puts "\n--- Constant Reassignment ---"
begin
  Config::VERSION = "2.0.0"
rescue => e
  puts "  Warning: #{e.message}"
end

# freeze constants
puts "\n--- Frozen Constants ---"
class Config2
  VERSION = "1.0.0".freeze
  SETTINGS = {debug: true, timeout: 30}.freeze
end

puts "VERSION: #{Config2::VERSION}"
puts "SETTINGS: #{Config2::SETTINGS.inspect}"

begin
  Config2::SETTINGS[:debug] = false
rescue FrozenError => e
  puts "  Cannot modify frozen: #{e.message}"
end

# constant lookup
puts "\n--- Constant Lookup ---"
module Outer
  CONST = "outer"

  module Inner
    CONST = "inner"

    def self.show
      puts "  Inner CONST: #{CONST}"
    end
  end

  def self.show
    puts "  Outer CONST: #{CONST}"
  end
end

Outer.show
Outer::Inner.show

module A
  X = 1
end

module B
  X = 2

  def self.compare
    puts "  A::X: #{A::X}"
    puts "  X: #{X}"
  end
end

B.compare

# constant scoping
puts "\n--- Constant Scoping ---"
class MyClass
  CONST = "class constant"

  def self.show
    puts "  #{CONST}"
  end
end

puts "MyClass::CONST: #{MyClass::CONST}"
MyClass.show

module MyModule
  CONST = "module constant"
end

puts "MyModule::CONST: #{MyModule::CONST}"

# dynamic constant assignment error
puts "\n--- Dynamic Constant Assignment ---"
class MyClass2
  def method
    # CONST = "local"  # would error
  end
end
puts "  (commented out — would error)"

# autoload and require
puts "\n--- autoload and require ---"
module LazyApp
  autoload :User, 'models/user'
  autoload :Post, 'models/post'
end

puts "  autoload set up"
puts "  (would load on first access)"

# practical patterns
puts "\n--- Configuration Constants ---"
module Config3
  VERSION = "1.0.0"
  MAX_CONNECTIONS = 100
  TIMEOUT = 30
  LOG_LEVEL = :info

  def self.settings
    {
      version: VERSION,
      max_connections: MAX_CONNECTIONS,
      timeout: TIMEOUT,
      log_level: LOG_LEVEL
    }
  end
end

puts "settings: #{Config3.settings.inspect}"

# API endpoints
puts "\n--- API Endpoints ---"
module API
  module V1
    USERS = "/api/v1/users"
    POSTS = "/api/v1/posts"
    AUTH = "/api/v1/auth"
  end
end

puts "USERS: #{API::V1::USERS}"
puts "POSTS: #{API::V1::POSTS}"
puts "AUTH: #{API::V1::AUTH}"

# error classes
puts "\n--- Error Classes ---"
module MyApp2
  module Errors
    class BaseError < StandardError; end
    class NotFoundError < BaseError; end
    class ValidationError < BaseError; end
  end
end

begin
  raise MyApp2::Errors::NotFoundError, "User not found"
rescue MyApp2::Errors::BaseError => e
  puts "  Error: #{e.message}"
end

# constant best practices
puts "\n--- Best Practices ---"
puts "  GOOD: descriptive names (MAX_LOGIN_ATTEMPTS)"
puts "  BAD: magic numbers (5)"
puts "  GOOD: freeze mutable constants"

puts "\nSESSION44-OK"
