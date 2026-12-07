# جلسه ۶۸ — Custom exceptions

## اهداف یادگیری
- ساخت custom exception classes
- Exception hierarchy design
- Exception attributes و data
- Exception handling با custom types
- Error codes و categorization
- Practical error handling patterns

## ساخت Custom Exceptions

```ruby
# basic custom exception
class AppError < StandardError; end

class ValidationError < AppError; end
class NotFoundError < AppError; end
class AuthenticationError < AppError; end

# raise custom exception
raise ValidationError, "Invalid input"
raise NotFoundError, "User not found"

# rescue custom exception
begin
  raise ValidationError, "Email is required"
rescue ValidationError => e
  puts "Validation error: #{e.message}"
rescue AppError => e
  puts "App error: #{e.message}"
end
```

## Exception با Attributes

```ruby
class APIError < StandardError
  attr_reader :status_code, :response_body, :endpoint

  def initialize(message, status_code: nil, response_body: nil, endpoint: nil)
    super(message)
    @status_code = status_code
    @response_body = response_body
    @endpoint = endpoint
  end
end

# raise with attributes
raise APIError.new(
  "Request failed",
  status_code: 404,
  response_body: "Not found",
  endpoint: "/api/users"
)

# rescue and access attributes
begin
  raise APIError.new("Server error", status_code: 500)
rescue APIError => e
  puts "Status: #{e.status_code}"
  puts "Message: #{e.message}"
end
```

## Exception Hierarchy Design

```ruby
# base exception
class ApplicationError < StandardError
  attr_reader :code, :details

  def initialize(message, code: nil, details: nil)
    super(message)
    @code = code
    @details = details || {}
  end
end

# domain-specific exceptions
class UserError < ApplicationError; end
class PostError < ApplicationError; end
class CommentError < ApplicationError; end

# specific errors
class UserNotFoundError < UserError
  def initialize(user_id)
    super("User not found", code: "USER_NOT_FOUND", details: { user_id: user_id })
  end
end

class InvalidEmailError < UserError
  def initialize(email)
    super("Invalid email format", code: "INVALID_EMAIL", details: { email: email })
  end
end

class PostNotFoundError < PostError
  def initialize(post_id)
    super("Post not found", code: "POST_NOT_FOUND", details: { post_id: post_id })
  end
end

# usage
begin
  raise UserNotFoundError.new(123)
rescue UserNotFoundError => e
  puts "Error: #{e.message}"
  puts "Code: #{e.code}"
  puts "Details: #{e.details.inspect}"
rescue UserError => e
  puts "User error: #{e.message}"
rescue ApplicationError => e
  puts "App error: #{e.message}"
end
```

## Error Codes و Categorization

```ruby
class ErrorCode
  # Authentication errors (1xxx)
  INVALID_CREDENTIALS = "AUTH_001"
  TOKEN_EXPIRED = "AUTH_002"
  ACCESS_DENIED = "AUTH_003"

  # Validation errors (2xxx)
  REQUIRED_FIELD = "VAL_001"
  INVALID_FORMAT = "VAL_002"
  OUT_OF_RANGE = "VAL_003"

  # Resource errors (3xxx)
  NOT_FOUND = "RES_001"
  ALREADY_EXISTS = "RES_002"
  CONFLICT = "RES_003"

  # Server errors (5xxx)
  INTERNAL_ERROR = "SRV_001"
  SERVICE_UNAVAILABLE = "SRV_002"
  TIMEOUT = "SRV_003"
end

class AppException < StandardError
  attr_reader :code, :category, :http_status

  def initialize(message, code:, category:, http_status: 500)
    super(message)
    @code = code
    @category = category
    @http_status = http_status
  end

  def to_h
    {
      error: message,
      code: code,
      category: category,
      http_status: http_status
    }
  end
end

class AuthenticationException < AppException
  def initialize(message, code = ErrorCode::INVALID_CREDENTIALS)
    super(message, code: code, category: :authentication, http_status: 401)
  end
end

class ValidationException < AppException
  def initialize(message, code = ErrorCode::REQUIRED_FIELD)
    super(message, code: code, category: :validation, http_status: 400)
  end
end

class NotFoundException < AppException
  def initialize(message, code = ErrorCode::NOT_FOUND)
    super(message, code: code, category: :resource, http_status: 404)
  end
end

# usage
begin
  raise AuthenticationException.new("Invalid credentials")
rescue AuthenticationException => e
  puts e.to_h.inspect
end
```

## Exception Handling Middleware

```ruby
class ErrorHandler
  def self.handle(exception)
    case exception
    when AuthenticationException
      { status: 401, body: exception.to_h }
    when ValidationException
      { status: 400, body: exception.to_h }
    when NotFoundException
      { status: 404, body: exception.to_h }
    when AppException
      { status: exception.http_status, body: exception.to_h }
    when StandardError
      { status: 500, body: { error: "Internal server error" } }
    end
  end
end

# simulate request handling
def handle_request
  # simulate error
  raise ValidationException.new("Email is required", ErrorCode::REQUIRED_FIELD)
end

begin
  handle_request
rescue => e
  response = ErrorHandler.handle(e)
  puts "Status: #{response[:status]}"
  puts "Body: #{response[:body].inspect}"
end
```

## Custom Exception Best Practices

```ruby
# 1. Inherit from StandardError (not Exception)
class MyError < StandardError; end  # Good
# class MyError < Exception; end   # Bad — won't be caught by default rescue

# 2. Provide meaningful error messages
class UserError < StandardError
  def initialize(user_id, action)
    super("Failed to #{action} user #{user_id}")
  end
end

# 3. Include relevant context
class APIError < StandardError
  attr_reader :endpoint, :status_code

  def initialize(endpoint, status_code, message = nil)
    @endpoint = endpoint
    @status_code = status_code
    super(message || "API request to #{endpoint} failed with status #{status_code}")
  end
end

# 4. Use exception chaining
begin
  risky_operation
rescue => e
  raise AppError, "Operation failed: #{e.message}"
end

# 5. Don't catch Exception (catches everything including system exits)
begin
  # code
rescue Exception => e  # Bad!
  # handle
end
```

## کد این جلسه

`code/main.rb` — دمو custom exceptions.
