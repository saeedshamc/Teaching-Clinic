# پاسخ تمرین‌های جلسه ۴۴

## آسان
```ruby
module MyApp
  module Models
    class User; end
  end
end
```

### ۲. Constants
```ruby
class Config
  VERSION = "1.0.0"
  MAX_USERS = 1000
end
```

## متوسط
```ruby
module Outer
  CONST = "outer"
  module Inner
    CONST = "inner"
  end
end
Outer::Inner::CONST  # => inner
Outer::CONST         # => outer
```

### ۴. Absolute reference
```ruby
module A
  X = 1
end
module B
  X = 2
  def self.compare
    puts A::X  # => 1
    puts X     # => 2
  end
end
```

## سخت
```ruby
module MyApp
  module Errors
    class BaseError < StandardError; end
    class NotFoundError < BaseError; end
  end
end
```

### ۶. Frozen constants
```ruby
class Config
  SETTINGS = {debug: true}.freeze
  ALLOWED_ROLES = %w[admin user].freeze
end
```
