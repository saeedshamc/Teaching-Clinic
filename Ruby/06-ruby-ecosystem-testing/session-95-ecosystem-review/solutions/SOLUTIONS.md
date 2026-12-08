# پاسخ تمرین‌های جلسه ۹۵

## آسان

### ۱
```ruby
source "https://rubygems.org"

gem "rspec"
gem "sinatra"
gem "json"
```

### ۲
```ruby
require 'minitest/autorun'

class ReviewTest < Minitest::Test
  def test_assertions
    assert_equal 4, 2 + 2
    assert_includes "hello", "ell"
    assert_raises(ArgumentError) { raise ArgumentError }
    assert_nil nil
    assert_operator 5, :>, 3
  end
end
```

## متوسط

### ۳
```ruby
require 'sinatra/base'

class MyApp < Sinatra::Base
  get "/" do
    "Hello World"
  end

  get "/users/:id" do
    "User #{params[:id]}"
  end

  post "/users" do
    "Created: #{params[:name]}"
  end
end
```

### ۴
```ruby
class DynamicMethods
  %i[alpha beta gamma delta epsilon].each do |name|
    define_method(name) { "Method #{name} called" }
  end
end
```

## سخت

### ۵
```ruby
class MiniFramework
  def self.route(path, &block)
    define_method("handle_#{path.gsub('/', '_')}", &block)
  end

  def method_missing(name, *args)
    if name.to_s.start_with?("handle_")
      instance_exec(*args, &self.class.instance_method(name).bind(self))
    else
      super
    end
  end
end
```

### ۶
```ruby
require 'benchmark/ips'

data = (1..50_000).to_a

Benchmark.ips do |x|
  x.report("map") { data.map { |n| n * 2 } }
  x.report("select") { data.select { |n| n.even? } }
  x.report("reject") { data.reject { |n| n.even? } }
  x.report("reduce") { data.reduce(:+) }
  x.report("each_with_object") do
    data.each_with_object([]) { |n, acc| acc << n if n.even? }
  end
  x.compare!
end
```
