# جلسه ۷۸ — Minitest مقدمه

## اهداف یادگیری
- چرا تست بنویسیم
- Minitest چیست (built-in با Ruby)
- ساختار تست با Minitest::Test
- `assert` / `assert_equal` / `refute`
- `setup` و `teardown`
- اجرای تست با `ruby -I test` و rake

## چرا تست؟

- اطمینان از درستی کد
- جلوگیری از regression
- مستندسازی رفتار مورد انتظار
- refactor با خیال راحت

## Minitest

Minitest یک فریم‌ورک تست minimal است که **همراه Ruby** نصب می‌شود:

```ruby
require 'minitest/autorun'

class CalculatorTest < Minitest::Test
  def test_addition
    assert_equal 4, 2 + 2
  end

  def test_subtraction
    assert_equal 3, 5 - 2
  end
end
```

اجرا:
```bash
ruby test/calculator_test.rb
# یا
ruby -I test -I lib test/calculator_test.rb
```

## ساختار فایل تست

```
project/
├── lib/
│   └── calculator.rb
└── test/
    └── test_calculator.rb
```

```ruby
# test/test_calculator.rb
$LOAD_PATH.unshift File.expand_path("../lib", __dir__)
require 'minitest/autorun'
require 'calculator'

class CalculatorTest < Minitest::Test
  # ...
end
```

## Assertions اصلی

| متد | معنی |
|---|---|
| `assert test` | test truthy باشد |
| `assert_equal exp, act` | برابری |
| `assert_nil obj` | nil باشد |
| `assert_raises(Klass) { }` | exception پرتاب شود |
| `refute test` | test falsey باشد |
| `refute_equal exp, act` | نابرابری |
| `assert_in_delta exp, act, delta` | تقریب اعشاری |
| `assert_match regex, str` | regex match |
| `assert_throws(sym) { }` | throw شود |

## setup و teardown

```ruby
class UserTest < Minitest::Test
  def setup
    @user = User.new("Alice", 30)
    @db = Database.new(:memory)
  end

  def teardown
    @db.close
  end

  def test_name
    assert_equal "Alice", @user.name
  end
end
```

## Spec-style (minitest/spec)

```ruby
require 'minitest/autorun'
require 'minitest/spec'

describe Calculator do
  it "adds numbers" do
    _(Calculator.new.add(2, 3)).must_equal 5
  end
end
```

## Demo

`code/main.rb` را اجرا کنید.

## پروژهٔ عملی

`project/PROJECT.md`
