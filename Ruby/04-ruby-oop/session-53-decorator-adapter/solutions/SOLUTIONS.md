# پاسخ تمرین‌های جلسه ۵۳

## آسان
```ruby
class MilkDecorator
  def initialize(coffee); @coffee = coffee; end
  def cost; @coffee.cost + 1; end
end
```

### ۲. Adapter
```ruby
class UserAdapter
  def initialize(legacy); @legacy = legacy; end
  def name; "#{@legacy.firstName} #{@legacy.lastName}"; end
end
```

## متوسط
```ruby
service = LoggingDecorator.new(CachingDecorator.new(Service.new))
```

### ۴. API versioning
```ruby
class APIV1Adapter
  def initialize(client); @client = client; end
  def get(endpoint); @client.get("/v1#{endpoint}"); end
end
```

## سخت
```ruby
class CompressedReader
  def initialize(reader); @reader = reader; end
end
class EncryptedReader
  def initialize(reader); @reader = reader; end
end
```

### ۶. API decorators
```ruby
client = AuthenticatedClient.new(RateLimitedClient.new(APIClient.new(url), 10), "key")
```
