# پروژهٔ جلسه ۶۸ — E-commerce Error System Solution
puts "=== E-commerce Error System ==="

# Error codes
module ErrorCode
  # Product errors (1xxx)
  PRODUCT_NOT_FOUND = "PROD_001"
  INSUFFICIENT_STOCK = "PROD_002"
  INVALID_PRODUCT = "PROD_003"
  DUPLICATE_PRODUCT = "PROD_004"

  # Order errors (2xxx)
  ORDER_NOT_FOUND = "ORD_001"
  INVALID_ORDER = "ORD_002"
  ORDER_ALREADY_SHIPPED = "ORD_003"
  PAYMENT_REQUIRED = "ORD_004"

  # Payment errors (3xxx)
  PAYMENT_FAILED = "PAY_001"
  INSUFFICIENT_FUNDS = "PAY_002"
  CARD_DECLINED = "PAY_003"
  PAYMENT_TIMEOUT = "PAY_004"

  # User errors (4xxx)
  USER_NOT_FOUND = "USER_001"
  INVALID_CREDENTIALS = "USER_002"
  ACCOUNT_SUSPENDED = "USER_003"

  # Shipping errors (5xxx)
  INVALID_ADDRESS = "SHIP_001"
  SHIPPING_UNAVAILABLE = "SHIP_002"
  TRACKING_NOT_FOUND = "SHIP_003"
end

# Base exception
class EcommerceError < StandardError
  attr_reader :code, :category, :http_status, :details, :suggestions

  def initialize(message, code:, category:, http_status: 500, details: {}, suggestions: [])
    super(message)
    @code = code
    @category = category
    @http_status = http_status
    @details = details
    @suggestions = suggestions
  end

  def to_h
    {
      error: message,
      code: code,
      category: category,
      http_status: http_status,
      details: details,
      suggestions: suggestions
    }
  end

  def user_message
    case category
    when :product
      "We couldn't find or process your product request. #{suggestions.join(" ")}"
    when :order
      "There was an issue with your order. #{suggestions.join(" ")}"
    when :payment
      "Your payment couldn't be processed. #{suggestions.join(" ")}"
    when :user
      "There was an issue with your account. #{suggestions.join(" ")}"
    when :shipping
      "There was an issue with shipping. #{suggestions.join(" ")}"
    else
      message
    end
  end
end

# Product exceptions
class ProductNotFoundError < EcommerceError
  def initialize(product_id)
    super(
      "Product not found",
      code: ErrorCode::PRODUCT_NOT_FOUND,
      category: :product,
      http_status: 404,
      details: { product_id: product_id },
      suggestions: ["Check the product ID", "Browse our catalog"]
    )
  end
end

class InsufficientStockError < EcommerceError
  def initialize(product_id, requested, available)
    super(
      "Insufficient stock",
      code: ErrorCode::INSUFFICIENT_STOCK,
      category: :product,
      http_status: 409,
      details: { product_id: product_id, requested: requested, available: available },
      suggestions: ["Reduce quantity", "Check back later", "Choose alternative product"]
    )
  end
end

class InvalidProductError < EcommerceError
  def initialize(field, value)
    super(
      "Invalid product data",
      code: ErrorCode::INVALID_PRODUCT,
      category: :product,
      http_status: 400,
      details: { field: field, value: value },
      suggestions: ["Check the #{field} format", "Provide valid data"]
    )
  end
end

# Order exceptions
class OrderNotFoundError < EcommerceError
  def initialize(order_id)
    super(
      "Order not found",
      code: ErrorCode::ORDER_NOT_FOUND,
      category: :order,
      http_status: 404,
      details: { order_id: order_id },
      suggestions: ["Check order number", "Contact support"]
    )
  end
end

class InvalidOrderError < EcommerceError
  def initialize(reason)
    super(
      "Invalid order",
      code: ErrorCode::INVALID_ORDER,
      category: :order,
      http_status: 400,
      details: { reason: reason },
      suggestions: ["Review order details", "Update cart"]
    )
  end
end

# Payment exceptions
class PaymentFailedError < EcommerceError
  def initialize(reason = "Payment declined")
    super(
      "Payment failed",
      code: ErrorCode::PAYMENT_FAILED,
      category: :payment,
      http_status: 402,
      details: { reason: reason },
      suggestions: ["Try a different payment method", "Contact your bank"]
    )
  end
end

class InsufficientFundsError < EcommerceError
  def initialize(required, available)
    super(
      "Insufficient funds",
      code: ErrorCode::INSUFFICIENT_FUNDS,
      category: :payment,
      http_status: 402,
      details: { required: required, available: available },
      suggestions: ["Use a different card", "Add funds to account"]
    )
  end
end

# User exceptions
class UserNotFoundError < EcommerceError
  def initialize(user_id)
    super(
      "User not found",
      code: ErrorCode::USER_NOT_FOUND,
      category: :user,
      http_status: 404,
      details: { user_id: user_id },
      suggestions: ["Check email", "Create new account"]
    )
  end
end

class InvalidCredentialsError < EcommerceError
  def initialize
    super(
      "Invalid credentials",
      code: ErrorCode::INVALID_CREDENTIALS,
      category: :user,
      http_status: 401,
      suggestions: ["Check email and password", "Reset password"]
    )
  end
end

# Shipping exceptions
class InvalidAddressError < EcommerceError
  def initialize(field)
    super(
      "Invalid shipping address",
      code: ErrorCode::INVALID_ADDRESS,
      category: :shipping,
      http_status: 400,
      details: { field: field },
      suggestions: ["Check address format", "Provide complete address"]
    )
  end
end

# Error handler
class ErrorHandler
  def self.handle(exception)
    case exception
    when EcommerceError
      {
        status: exception.http_status,
        body: {
          error: exception.user_message,
          code: exception.code,
          details: exception.details,
          suggestions: exception.suggestions
        }
      }
    when StandardError
      {
        status: 500,
        body: { error: "Internal server error", code: "SRV_001" }
      }
    end
  end
end

# Error logger
class ErrorLogger
  attr_reader :errors

  def initialize
    @errors = []
  end

  def log(exception, context = {})
    @errors << {
      timestamp: Time.now,
      exception_class: exception.class.name,
      message: exception.message,
      code: exception.respond_to?(:code) ? exception.code : nil,
      context: context,
      backtrace: exception.backtrace&.first(5)
    }
  end

  def recent(limit = 10)
    @errors.last(limit)
  end

  def by_code(code)
    @errors.select { |e| e[:code] == code }
  end

  def by_category(category)
    @errors.select { |e| e[:exception_class].include?(category.to_s.capitalize) }
  end

  def report
    puts "Error Report:"
    puts "  Total errors: #{@errors.size}"
    puts "  By code:"
    @errors.group_by { |e| e[:code] }.each do |code, errors|
      puts "    #{code}: #{errors.size}"
    end
  end
end

# Test exceptions
puts "Testing exceptions..."

exceptions = [
  ProductNotFoundError.new(123),
  InsufficientStockError.new(456, 10, 5),
  InvalidProductError.new(:price, -10),
  OrderNotFoundError.new(789),
  InvalidOrderError.new("Empty cart"),
  PaymentFailedError.new("Card declined"),
  InsufficientFundsError.new(100, 50),
  UserNotFoundError.new(999),
  InvalidCredentialsError.new,
  InvalidAddressError.new(:zip_code)
]

logger = ErrorLogger.new

exceptions.each do |exception|
  logger.log(exception, { user_id: 1, session_id: "abc123" })

  response = ErrorHandler.handle(exception)
  puts "\n#{exception.class.name}:"
  puts "  Status: #{response[:status]}"
  puts "  Message: #{response[:body][:error]}"
  puts "  Code: #{response[:body][:code]}"
  puts "  Suggestions: #{response[:body][:suggestions].join(", ")}"
end

puts "\n" + "=" * 60
logger.report

puts "\nPROJECT-COMPLETE"
