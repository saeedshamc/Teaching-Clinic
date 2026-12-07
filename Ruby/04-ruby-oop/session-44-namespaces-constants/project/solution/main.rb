# پروژهٔ جلسه ۴۴ — Modular Web Framework Solution
puts "=== Modular Web Framework ==="

# Framework constants
module Framework
  VERSION = "1.0.0"
  MAX_REQUESTS = 10000
  TIMEOUT = 30
  DEFAULT_PORT = 3000
end

# Namespaces
module MyApp
  module Models
    class User
      attr_accessor :name, :email

      def initialize(name, email)
        @name = name
        @email = email
      end
    end
  end

  module Controllers
    class BaseController
      def render(data)
        puts "  Rendering: #{data}"
      end
    end

    class UsersController < BaseController
      def index
        render({users: ["Alice", "Bob"]})
      end

      def show(id)
        render({user: "User #{id}"})
      end
    end
  end

  module Middleware
    class Logger
      def call(env)
        puts "  [LOG] #{env[:method]} #{env[:path]}"
        {status: 200}
      end
    end

    class Auth
      def call(env)
        if env[:authenticated]
          {status: 200}
        else
          {status: 401}
        end
      end
    end
  end

  module Errors
    class BaseError < StandardError; end
    class NotFoundError < BaseError; end
    class UnauthorizedError < BaseError; end
  end
end

# API versioning
module API
  module V1
    BASE_PATH = "/api/v1"
    USERS_PATH = "#{BASE_PATH}/users"
    POSTS_PATH = "#{BASE_PATH}/posts"
  end
end

# Configuration
module Config
  DATABASE = {
    host: "localhost",
    port: 5432,
    name: "myapp"
  }.freeze

  CACHE = {
    ttl: 300,
    max_size: 1000
  }.freeze

  LOGGING = {
    level: :info,
    file: "app.log"
  }.freeze
end

# Test framework
puts "Framework version: #{Framework::VERSION}"
puts "Max requests: #{Framework::MAX_REQUESTS}"

puts "\nAPI endpoints:"
puts "  Users: #{API::V1::USERS_PATH}"
puts "  Posts: #{API::V1::POSTS_PATH}"

puts "\nModels:"
user = MyApp::Models::User.new("Alice", "alice@example.com")
puts "  User: #{user.name} <#{user.email}>"

puts "\nControllers:"
controller = MyApp::Controllers::UsersController.new
controller.index
controller.show(1)

puts "\nMiddleware:"
logger = MyApp::Middleware::Logger.new
logger.call({method: "GET", path: "/users"})

auth = MyApp::Middleware::Auth.new
auth.call({authenticated: true})
auth.call({authenticated: false})

puts "\nErrors:"
begin
  raise MyApp::Errors::NotFoundError, "User not found"
rescue MyApp::Errors::BaseError => e
  puts "  Caught: #{e.message}"
end

puts "\nConfig:"
puts "  Database: #{Config::DATABASE.inspect}"
puts "  Cache: #{Config::CACHE.inspect}"

puts "\nPROJECT-COMPLETE"
