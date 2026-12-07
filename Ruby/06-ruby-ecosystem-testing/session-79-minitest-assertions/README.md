# جلسه ۷۹ — Minitest Assertions عمیق

## اهداف یادگیری
- تمام assertionهای Minitest
- `assert_includes` / `assert_instance_of` / `assert_respond_to`
- `assert_output` / `assert_silent` برای IO
- `assert_throws` / `catch` testing
- Custom assertion messages
- `skip` و `flunk`

## Assertions کامل

```ruby
require 'minitest/autorun'

class AssertionsTest < Minitest::Test
  def test_basics
    assert true
    refute false
    assert_equal 5, 2 + 3
    refute_equal 5, 2 + 4
    assert_nil nil
    refute_nil "value"
    assert_same obj, obj        # object_id یکسان
    refute_same obj1, obj2
  end

  def test_numeric
    assert_in_delta 3.14, Math::PI, 0.01
    assert_in_epsilon 1.0, 1.0 + 1e-10
    assert_operator 5, :>, 3
    assert_operator 5, :<=, 5
    refute_operator 3, :>, 5
  end

  def test_collections
    arr = [1, 2, 3]
    assert_includes arr, 2
    refute_includes arr, 5
    assert_empty []
    refute_empty [1]
    assert_match /\d+/, "abc123"
    refute_match /\d/, "abc"
  end

  def test_objects
    obj = Object.new
    assert_instance_of String, "hello"
    refute_instance_of Integer, "hello"
    assert_kind_of Numeric, 42
    assert_respond_to obj, :to_s
    refute_respond_to obj, :nonexistent
  end

  def test_exceptions
    assert_raises(ArgumentError) { Integer("abc") }
    assert_raises(ZeroDivisionError, RuntimeError) { raise "custom" }
  end

  def test_io
    assert_output(/hello/, /err/) { puts "hello"; warn "err" }
    assert_silent { x = 1 + 1 }
  end

  def test_throws
    assert_throws(:done) { throw :done }
    catch(:done) { throw :done, "value" }
  end
end
```

## Custom Messages

```ruby
def test_with_message
  assert_equal 5, result, "Expected 5 but got #{result}"
  assert user.valid?, "User should be valid: #{user.errors}"
end
```

## skip و flunk

```ruby
def test_platform_specific
  skip "Not on Windows" unless RUBY_PLATFORM =~ /mingw/
  # تست فقط روی Windows
end

def test_known_bug
  flunk "This feature is not implemented yet"
end
```

## Demo

`code/main.rb` را اجرا کنید — همهٔ assertionها در عمل.

## پروژهٔ عملی

`project/PROJECT.md`
