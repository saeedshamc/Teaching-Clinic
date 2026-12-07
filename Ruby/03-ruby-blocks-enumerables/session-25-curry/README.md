# جلسه ۲۵ — Curry و Partial Application

## اهداف یادگیری
- Curry چیست
- Partial application
- Multi-argument curry
- Practical use cases
- Performance considerations

## Curry چیست؟

Curry یک function را به series of single-argument functions تبدیل می‌کند.

```ruby
# simple curry
def curry2(&block)
  ->(a) do
    ->(b) { block.call(a, b) }
  end
end

add = curry2 { |a, b| a + b }
add5 = add.call(5)
puts add5.call(3)  # => 8

# or with lambda
add = ->(a, b) { a + b }
add_curried = curry2(&add)
puts add_curried.call(5).call(3)  # => 8
```

## Multi-Argument Curry

```ruby
# 3-argument curry
def curry3(&block)
  ->(a) do
    ->(b) do
      ->(c) { block.call(a, b, c) }
    end
  end
end

add3 = curry3 { |a, b, c| a + b + c }
puts add3.call(1).call(2).call(3)  # => 6

# or with nested lambdas
add3 = ->(a) { ->(b) { ->(c) { a + b + c } } }
puts add3.call(1).call(2).call(3)  # => 6

# 4-argument curry
def curry4(&block)
  ->(a) do
    ->(b) do
      ->(c) do
        ->(d) { block.call(a, b, c, d) }
      end
    end
  end
end

add4 = curry4 { |a, b, c, d| a + b + c + d }
puts add4.call(1).call(2).call(3).call(4)  # => 10
```

## Partial Application

```ruby
# partial application — fix some arguments
def add(a, b)
  a + b
end

add5 = ->(b) { add(5, b) }
puts add5.call(3)  # => 8

# or with curry
add_curried = curry2(&->(a, b) { a + b })
add5 = add_curried.call(5)
puts add5.call(3)  # => 8

# partial application with multiple args
def multiply(a, b, c)
  a * b * c
end

multiply_by_2 = ->(b, c) { multiply(2, b, c) }
puts multiply_by_2.call(3, 4)  # => 24

# or with curry
multiply_curried = curry3(&->(a, b, c) { a * b * c })
multiply_by_2 = multiply_curried.call(2)
multiply_by_2_by_3 = ->(c) { multiply_by_2.call(3, c) }
puts multiply_by_2_by_3.call(4)  # => 24
```

## Practical Use Cases

### Function Composition

```ruby
# compose functions
compose = ->(f, g) { ->(x) { f.call(g.call(x)) } }

# pipe functions
pipe = ->(*funcs) { ->(x) { funcs.reduce(x) { |acc, f| f.call(acc) } } }

# example
double = ->(x) { x * 2 }
increment = ->(x) { x + 1 }
upcase = ->(s) { s.upcase }
reverse = ->(s) { s.reverse }

# compose
twice_increment = compose.call(increment, increment)
puts twice_increment.call(5)  # => 7

# pipe
transform = pipe.call(upcase, reverse, ->(s) { "#{s}!" })
puts transform.call("hello")  # => "!OLLEH"
```

### Callback Registry

```ruby
# curry for event handlers
def on(event, &callback)
  ->(*args) { callback.call(*args) }
end

click_handler = on(:click) { |x, y| puts "Clicked at #{x}, #{y}" }
click_handler.call(100, 200)
```

### Validation Pipeline

```ruby
# curry for validation
def validate(field, rule, &block)
  ->(value) { block.call(value) }
end

email_validator = validate(:email, :format) { |v| v.include?("@") }
phone_validator = validate(:phone, :format) { |v| v.match?(/\d{3}-\d{3}-\d{4}/) }

puts email_validator.call("user@example.com")  # => true
puts phone_validator.call("123-456-7890")      # => true
```

## Performance Considerations

```ruby
# curry creates nested lambdas — has overhead
# but useful for abstraction

# for simple cases, use direct method calls
# for complex cases, curry provides flexibility

# avoid deep currying in hot paths
```

## کد این جلسه

`code/main.rb` — دمو curry و partial application.
