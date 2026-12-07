# جلسه ۴۴ — Namespaces و Constants

## اهداف یادگیری
- Namespaces با modules
- Constants در Ruby
- Constant lookup و scoping
- `::` برای absolute references
- Constant reassignment warnings
- Practical namespace patterns

## Namespaces با Modules

```ruby
# namespace — module برای organization
module MyApp
  module Models
    class User
      attr_accessor :name
    end
  end

  module Controllers
    class UsersController
      def index
        puts "Listing users"
      end
    end
  end
end

# access با ::
user = MyApp::Models::User.new
controller = MyApp::Controllers::UsersController.new

# یا با require_relative
# require_relative 'models/user'
# require_relative 'controllers/users_controller'
```

## Constants

```ruby
# constants — uppercase, frozen by convention
class Config
  VERSION = "1.0.0"
  MAX_USERS = 1000
  DEFAULT_TIMEOUT = 30
end

puts Config::VERSION  # => 1.0.0

# constants are not truly frozen
Config::VERSION = "2.0.0"  # warning: already initialized constant

# freeze برای immutable
class Config2
  VERSION = "1.0.0".freeze
  SETTINGS = {debug: true}.freeze
end
```

## Constant Lookup

```ruby
# constant lookup — lexical scope
module Outer
  CONST = "outer"

  module Inner
    CONST = "inner"

    def self.show
      puts CONST  # => inner (lexical scope)
    end
  end

  def self.show
    puts CONST  # => outer
  end
end

Outer.show        # => outer
Outer::Inner.show # => inner

# :: برای absolute reference
module A
  X = 1
end

module B
  X = 2

  def self.compare
    puts A::X  # => 1 (absolute)
    puts X     # => 2 (lexical)
  end
end

B.compare
```

## Constant Scoping

```ruby
# constants در class
class MyClass
  CONST = "class constant"

  def self.show
    puts CONST
  end
end

MyClass::CONST  # => class constant
MyClass.show    # => class constant

# constants در module
module MyModule
  CONST = "module constant"
end

MyModule::CONST  # => module constant

# constants در method — not allowed!
class MyClass2
  def method
    CONST = "local"  # => dynamic constant assignment error
  end
end
```

## autoload و require

```ruby
# autoload — lazy loading
module MyApp
  autoload :User, 'models/user'
  autoload :Post, 'models/post'
end

# require — eager loading
require 'json'
require_relative 'models/user'

# require_relative — relative to current file
# require — absolute or gem path
```

## Practical Patterns

### Configuration Constants

```ruby
module Config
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

puts Config.settings.inspect
```

### API Endpoints

```ruby
module API
  module V1
    USERS = "/api/v1/users"
    POSTS = "/api/v1/posts"
    AUTH = "/api/v1/auth"
  end
end

puts API::V1::USERS  # => /api/v1/users
```

### Error Classes

```ruby
module MyApp
  module Errors
    class BaseError < StandardError; end
    class NotFoundError < BaseError; end
    class ValidationError < BaseError; end
  end
end

begin
  raise MyApp::Errors::NotFoundError, "User not found"
rescue MyApp::Errors::BaseError => e
  puts "Error: #{e.message}"
end
```

## Constant Best Practices

```ruby
# GOOD — descriptive names
class User
  MAX_LOGIN_ATTEMPTS = 5
  SESSION_TIMEOUT = 3600
end

# BAD — magic numbers
class User
  def login
    if attempts > 5  # what is 5?
      # ...
    end
  end
end

# GOOD — freeze mutable constants
class Config
  ALLOWED_ROLES = %w[admin user guest].freeze
  DEFAULT_SETTINGS = {theme: "light"}.freeze
end
```

## کد این جلسه

`code/main.rb` — دمو namespaces و constants.
