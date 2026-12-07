# پاسخ تمرین‌های جلسه ۲۵

## آسان
```ruby
def curry2(&block)
  ->(a) { ->(b) { block.call(a, b) } }
end
add = curry2 { |a, b| a + b }
add5 = add.call(5)
```

### ۲. Partial application
```ruby
add5 = ->(b) { add(5, b) }
add5.call(3)  # => 8
```

## متوسط
```ruby
def curry3(&block)
  ->(a) { ->(b) { ->(c) { block.call(a, b, c) } } }
end
```

### ۴. Composition
```ruby
compose = ->(f, g) { ->(x) { f.call(g.call(x)) } }
pipe = ->(*funcs) { ->(x) { funcs.reduce(x) { |acc, f| f.call(acc) } } }
```

## سخت
```ruby
def validate(field, rule, &block)
  ->(value) { block.call(value) }
end
email_validator = validate(:email, :format) { |v| v.include?("@") }
```

### ۶. Event handlers
```ruby
def on(event, &callback)
  ->(*args) { callback.call(*args) }
end
click_handler = on(:click) { |x, y| puts "Clicked #{x}, #{y}" }
```
