# پاسخ تمرین‌های جلسه ۸۰

## آسان
```ruby
mock_http = Minitest::Mock.new
mock_http.expect(:get, "response", ["/api/data"])

client = HttpClient.new(mock_http)
client.fetch("/api/data")
mock_http.verify
```

### ۲. Stub
```ruby
user = User.new
user.stub(:admin?, true) do
  assert user.admin?
end
refute user.admin?
```

## متوسط
```ruby
mock.expect(:save, true, [String])      # هر String
mock.expect(:find, nil, [Integer])      # Integer
mock.expect(:delete, nil)               # بدون آرگومان
```

### ۴. OrderProcessor
```ruby
def test_process_order
  payment = Minitest::Mock.new
  notifier = Minitest::Mock.new
  
  payment.expect(:charge, true, [50.0])
  notifier.expect(:send_confirmation, true, ["order_123"])
  
  processor = OrderProcessor.new(payment, notifier)
  processor.process(order)
  
  payment.verify
  notifier.verify
end
```

### ۵. Time stub
```ruby
def test_with_fixed_time
  Time.stub(:now, Time.new(2024, 1, 1)) do
    assert_equal 2024, Time.now.year
  end
end
```

## سخت
```ruby
class FakeDatabase
  def initialize(data = {}) = @data = data
  def find(id) = @data[id]
  def save(record) = @data[record[:id]] = record
  def delete(id) = @data.delete(id)
end
```

### ۷. Exact args verification
```ruby
mock.expect(:calculate, 42, [2, 3])  # باید دقیقاً (2,3) باشد
# اگر با (3,2) صدا زده شود → MockExpectationError
```

### ۸. Nested mocks
```ruby
inner = Minitest::Mock.new
inner.expect(:value, 42)
outer = Minitest::Mock.new
outer.expect(:get_inner, inner)

result = outer.get_inner.value
assert_equal 42, result
outer.verify
inner.verify
```
