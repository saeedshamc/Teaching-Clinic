# پاسخ تمرین‌های جلسه ۷۹

## آسان
```ruby
def test_float_comparison
  assert_in_delta 3.14159, Math::PI, 0.0001
  assert_in_epsilon 1.0, 1.0 + 1e-10
end

def test_collections
  arr = [1, 2, 3]
  assert_includes arr, 2
  refute_includes arr, 5
  
  hash = { a: 1, b: 2 }
  assert_includes hash, :a
  refute_includes hash, :c
end
```

## متوسط
```ruby
class Greeter
  def greet(name) = puts "Hello, #{name}!"
end

def test_greeting
  assert_output(/Hello, Alice!/) { Greeter.new.greet("Alice") }
end
```

### ۴. Throws
```ruby
def test_throw
  result = catch(:done) do
    [1,2,3].each { |n| throw :done, n if n == 2 }
    nil
  end
  assert_equal 2, result
end
```

### ۵. Respond_to + kind_of
```ruby
def test_duck_typing
  obj = "hello"
  assert_respond_to obj, :upcase
  assert_kind_of String, obj
end
```

## سخت
```ruby
# Custom assertion
module CustomAssertions
  def assert_valid_email(email)
    assert_match /\A[\w.]+@[\w.]+\.\w+\z/, email,
      "Invalid email: #{email}"
  end
end

class EmailTest < Minitest::Test
  include CustomAssertions
  
  def test_email
    assert_valid_email "user@example.com"
  end
end
```

### ۷. Conditional skip
```ruby
def test_windows_only
  skip "Not Windows" unless RUBY_PLATFORM =~ /mingw/
  assert File.exist?("C:/")
end
```

### ۸. Flunk for known bugs
```ruby
def test_feature_not_ready
  flunk "Feature XYZ not implemented - see issue #123"
end
```
