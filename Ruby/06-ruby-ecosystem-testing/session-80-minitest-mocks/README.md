# جلسه ۸۰ — Minitest Mocks و Stubs

## اهداف یادگیری
- `Minitest::Mock` برای fake objects
- `stub` برای موقتاً جایگزین کردن متدها
- `expect` و `verify` برای expectation testing
- وقتی از Mock استفاده کنیم (و کی نه)
- Integration با dependency injection

## Mock vs Stub

| Mock | Stub |
|---|---|
| انتظارات (expectations) دارد | فقط پاسخ می‌دهد |
| `expect` + `verify` | `stub` |
| برای interaction testing | برای isolation |

## Minitest::Mock

```ruby
require 'minitest/mock'
require 'minitest/autorun'

class ApiClient
  def initialize(http) = @http = http

  def fetch_users
    @http.get("/users")
  end
end

class ApiClientTest < Minitest::Test
  def test_fetch_users
    mock_http = Minitest::Mock.new
    mock_http.expect(:get, '[{"name":"Alice"}]', ["/users"])

    client = ApiClient.new(mock_http)
    result = client.fetch_users

    assert_equal '[{"name":"Alice"}]', result
    mock_http.verify  # تأیید همهٔ expectها صدا زده شده‌اند
  end
end
```

## expect با آرگومان و چندبار

```ruby
mock = Minitest::Mock.new
mock.expect(:get, "resp1", ["/a"])
mock.expect(:get, "resp2", ["/b"])
mock.expect(:save, true, [String])   # هر String
mock.expect(:delete, nil)            # بدون آرگومان
```

## stub (تست بدون mock object)

```ruby
class User
  def admin? = false
end

class PermissionTest < Minitest::Test
  def test_admin_access
    user = User.new
    user.stub(:admin?, true) do
      assert user.admin?
      # فقط داخل block مقدار true است
    end
    refute user.admin?
  end
end
```

## stub برای متدهای کلاس

```ruby
Time.stub(:now, Time.at(0)) do
  assert_equal Time.at(0), Time.now
end
```

## Dependency Injection + Mock

```ruby
class OrderProcessor
  def initialize(payment_gateway, notifier)
    @payment = payment_gateway
    @notifier = notifier
  end

  def process(order)
    @payment.charge(order.total)
    @notifier.send_confirmation(order.id)
  end
end

class OrderProcessorTest < Minitest::Test
  def test_process
    payment = Minitest::Mock.new
    notifier = Minitest::Mock.new

    payment.expect(:charge, true, [100.0])
    notifier.expect(:send_confirmation, true, [123])

    processor = OrderProcessor.new(payment, notifier)
    processor.process(OpenStruct.new(total: 100.0, id: 123))

    payment.verify
    notifier.verify
  end
end
```

## Mock

- وقتی منطق داخلی را می‌خواهید تست کنید (نه interaction)
- وقتی mock maintenance cost بالاست
- برای simple value objects

## Demo

`code/main.rb` را اجرا کنید.

## پروژهٔ عملی

`project/PROJECT.md`
