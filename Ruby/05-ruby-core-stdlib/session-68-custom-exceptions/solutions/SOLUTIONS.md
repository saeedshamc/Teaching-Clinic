# پاسخ تمرین‌های جلسه ۶۸

## آسان
```ruby
class AppError < StandardError; end
class ValidationError < AppError; end

raise ValidationError, "Invalid input"
rescue ValidationError => e
  puts e.message
end
```

### ۲. Attributes
```ruby
class APIError < StandardError
  attr_reader :status_code

  def initialize(message, status_code:)
    super(message)
    @status_code = status_code
  end
end
```

## متوسط
```ruby
class ApplicationError < StandardError
  attr_reader :code, :details

  def initialize(message, code: nil, details: nil)
    super(message)
    @code = code
    @details = details
  end
end
```

### ۴. Error codes
```ruby
class ErrorCode
  INVALID_CREDENTIALS = "AUTH_001"
  REQUIRED_FIELD = "VAL_001"
end
```

### ۵. Middleware
```ruby
class ErrorHandler
  def self.handle(exception)
    case exception
    when ValidationError
      { status: 400, body: exception.to_h }
    else
      { status: 500, body: { error: "Internal" } }
    end
  end
end
```

## سخت
```ruby
class EcommerceError < StandardError; end
class ProductNotFoundError < EcommerceError; end
class InsufficientStockError < EcommerceError; end
class PaymentFailedError < EcommerceError; end
```

### ۷. Serialization
```ruby
def to_h
  { error: message, code: code, details: details }
end
```

### ۸. Chaining
```ruby
begin
  risky_operation
rescue => e
  raise AppError, "Operation failed: #{e.message}"
end
```
