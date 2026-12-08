# پاسخ تمرین‌های جلسه ۹۱

## آسان

### ۱
```ruby
class TestResponder
  def method_missing(name, *args)
    if name.to_s.end_with?("_test")
      "test passed"
    else
      super
    end
  end

  def respond_to_missing?(name, include_private = false)
    name.to_s.end_with?("_test") || super
  end
end
```

### ۲
```ruby
class Validator
  def method_missing(name, *args)
    super
  end

  def respond_to_missing?(name, include_private = false)
    name.to_s.start_with?("valid_") || super
  end
end
```

## متوسط

### ۳
```ruby
class LoggingDecorator
  def initialize(target)
    @target = target
    @log = []
  end

  attr_reader :log

  def method_missing(name, *args, &block)
    @log << "→ #{name}(#{args.inspect})"
    result = @target.send(name, *args, &block)
    @log << "← #{result.inspect}"
    result
  end

  def respond_to_missing?(name, include_private = false)
    @target.respond_to?(name) || super
  end
end
```

### ۴
```ruby
class ApiRouter
  def method_missing(name, *args)
    parts = name.to_s.split("_")
    verb = parts[0].upcase
    resource = parts[1..].join("_")
    if %w[GET POST PUT DELETE].include?(verb) && resource.present?
      "#{verb} /api/#{resource}"
    else
      super
    end
  end

  def respond_to_missing?(name, include_private = false)
    parts = name.to_s.split("_")
    %w[GET POST PUT DELETE].include?(parts[0].upcase) && parts.length > 1 || super
  end
end
```

## سخت

### ۵
```ruby
class Proxy < BasicObject
  def initialize(target)
    @target = target
  end

  def method_missing(name, *args, &block)
    @target.__send__(name, *args, &block)
  end

  def respond_to_missing?(name, include_private = false)
    @target.respond_to?(name) || ::Kernel.super
  end
end
```

### ۶
```ruby
class Mock
  def initialize
    @expectations = {}
    @calls = []
  end

  attr_reader :calls

  def expect(method_name, return_value)
    @expectations[method_name] = return_value
  end

  def method_missing(name, *args, &block)
    @calls << name
    @expectations[name] || nil
  end

  def respond_to_missing?(name, include_private = false)
    @expectations.key?(name) || super
  end
end
```
