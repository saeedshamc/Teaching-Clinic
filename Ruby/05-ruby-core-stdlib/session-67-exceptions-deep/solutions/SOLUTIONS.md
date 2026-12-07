# پاسخ تمرین‌های جلسه ۶۷

## آسان
```ruby
def divide(a, b)
  a / b
rescue ZeroDivisionError => e
  puts "Division by zero"
  nil
rescue TypeError => e
  puts "Type error"
  nil
end
```

### ۲. ensure
```ruby
def read_file(filename)
  file = File.open(filename)
  file.read
ensure
  file&.close
end
```

## متوسط
```ruby
def fetch_with_retry(url, max = 3)
  attempts = 0
  begin
    attempts += 1
    fetch(url)
  rescue NetworkError
    retry if attempts < max
    raise
  end
end
```

### ۴. Result Object
```ruby
class Result
  def self.success(value)
    new(true, value)
  end

  def self.failure(error)
    new(false, nil, error)
  end
end
```

### ۵. Error aggregation
```ruby
class ErrorAggregator
  def collect(&block)
    yield
  rescue => e
    @errors << { class: e.class, message: e.message }
  end
end
```

## سخت
```ruby
class CircuitBreaker
  def call
    raise "Circuit open" if @state == :open
    begin
      result = yield
      @state = :closed
      result
    rescue
      @failures += 1
      @state = :open if @failures >= @threshold
      raise
    end
  end
end
```

### ۷. Custom exceptions
```ruby
class AppError < StandardError; end
class ValidationError < AppError; end
class NotFoundError < AppError; end
```

### ۸. Middleware
```ruby
def with_error_handling
  yield
rescue => e
  log_error(e)
  { error: e.message }
end
```
