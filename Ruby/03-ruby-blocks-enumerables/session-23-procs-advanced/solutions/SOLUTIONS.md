# پاسخ تمرین‌های جلسه ۲۳

## آسان
```ruby
proc1 = proc { |x, y = 0| x + y }
proc1.call(1)      # => 1
proc1.call(1, 2)   # => 3

lambda1 = ->(x, y = 0) { x + y }
lambda1.call(1)    # => 1
```

### ۲. Method objects
```ruby
calc = Calculator.new
add_method = calc.method(:add)
add_method.call(3, 4)  # => 7
```

## متوسط
```ruby
def curry(&block)
  ->(arg) { ->(*args) { block.call(arg, *args) } }
end
add_five = curry(&->(a, b) { a + b }).call(5)
```

### ۴. Composition
```ruby
compose = ->(f, g) { ->(x) { f.call(g.call(x)) } }
```

## سخت
```ruby
class Registry
  def initialize
    @callbacks = Hash.new { |h, k| h[k] = [] }
  end
  def on(event, &cb)
    @callbacks[event] << cb
  end
  def emit(event, *args)
    @callbacks[event].each { |cb| cb.call(*args) }
  end
end
```

### ۶. Memoization
```ruby
def memoize(&block)
  cache = {}
  ->(key) { cache[key] ||= block.call(key) }
end
```
