# پاسخ تمرین‌های جلسه ۷۸

## آسان
```ruby
class StringFormatter
  def titleize(str) = str.split.map(&:capitalize).join(" ")
  def snake_case(str) = str.gsub(/([a-z])([A-Z])/, '\1_\2').downcase
end

require 'minitest/autorun'
class StringFormatterTest < Minitest::Test
  def setup
    @fmt = StringFormatter.new
  end

  def test_titleize
    assert_equal "Hello World", @fmt.titleize("hello world")
  end
end
```

## متوسط
```ruby
def test_divide_by_zero
  assert_raises(ZeroDivisionError) { 1 / 0 }
end

def test_float
  assert_in_delta 3.14, Math::PI, 0.01
end
```

### ۵. Spec-style
```ruby
require 'minitest/spec'

describe StringFormatter do
  it "titleizes" do
    _(StringFormatter.new.titleize("hello")).must_equal "Hello"
  end
end
```

## سخت
```ruby
class BankAccount
  attr_reader :balance
  def initialize(balance = 0) = @balance = balance
  def deposit(amount) = @balance += amount
  def withdraw(amount)
    raise "Insufficient funds" if amount > @balance
    @balance -= amount
  end
end

class BankAccountTest < Minitest::Test
  def setup
    @account = BankAccount.new(100)
  end

  def test_deposit
    @account.deposit(50)
    assert_equal 150, @account.balance
  end

  def test_withdraw
    @account.withdraw(30)
    assert_equal 70, @account.balance
  end

  def test_overdraft
    assert_raises(RuntimeError) { @account.withdraw(200) }
  end
end
```

### ۸. Mock
```ruby
require 'minitest/mock'

class APITest < Minitest::Test
  def test_fetch
    mock_http = Minitest::Mock.new
    mock_http.expect(:get, "response", ["/api/users"])

    client = ApiClient.new(mock_http)
    result = client.fetch_users

    mock_http.verify
    assert_equal "response", result
  end
end
```
