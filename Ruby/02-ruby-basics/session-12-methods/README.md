# جلسه ۱۲ — Methods

## اهداف یادگیری
- تعریف و صدا زدن متد
- Parameters و default values
- Keyword arguments
- Return values
- Blocks و yield
- Method visibility

## تعریف متد

```ruby
# basic
def greet
  puts "Hello"
end

# with parameters
def greet(name)
  puts "Hello, #{name}"
end

# with default values
def greet(name, greeting = "Hello")
  puts "#{greeting}, #{name}"
end

# multiple parameters
def add(a, b)
  a + b
end

# splat operator
def sum(*numbers)
  numbers.sum
end
sum(1, 2, 3)  # => 6
sum(1, 2, 3, 4, 5)  # => 15
```

## Keyword Arguments

```ruby
# required keyword
def greet(name:, age:)
  puts "#{name}, #{age}"
end

# optional keyword
def greet(name:, age: 0)
  puts "#{name}, #{age}"
end

# multiple keywords
def create_user(name:, email:, age: nil, **options)
  user = { name: name, email: email, age: age }
  user.merge!(options)
end

# **kwargs for dynamic keywords
def process(**options)
  options.each { |k, v| puts "#{k}: #{v}" }
end
process(name: "Alice", active: true)
```

## Return Values

```ruby
# implicit return (last expression)
def add(a, b)
  a + b  # returned automatically
end

# explicit return
def add(a, b)
  return a + b
end

# early return
def check_age(age)
  return "Too young" if age < 18
  return "Adult" if age >= 18
  "Unknown"
end

# multiple return values
def min_max(arr)
  [arr.min, arr.max]
end
min, max = min_max([1, 5, 3])  # destructuring
```

## Blocks و Yield

```ruby
# method with block
def each_item
  yield 1
  yield 2
  yield 3
end

each_item { |x| puts x }

# block with parameters
def process
  result = yield(5)
  puts "Result: #{result}"
end

process { |x| x * 2 }

# block_given?
def maybe_yield
  if block_given?
    yield
  else
    puts "No block given"
  end
end

maybe_yield { puts "Hello" }
maybe_yield

# &block parameter
def with_block(&block)
  block.call
end

with_block { puts "Hello from block" }
```

## Method Visibility

```ruby
class User
  def public_method
    "I am public"
  end

  protected
  def protected_method
    "I am protected"
  end

  private
  def private_method
    "I am private"
  end
end

user = User.new
puts user.public_method      # works
# puts user.protected_method  # NoMethodError
# puts user.private_method    # NoMethodError

# send to call private/protected
puts user.send(:private_method)  # works (bypasses visibility)
```

## Method Missing

```ruby
class Dynamic
  def method_missing(method_name, *args)
    puts "Called #{method_name} with #{args.inspect}"
  end

  def respond_to_missing?(method_name, include_private = false)
    true
  end
end

d = Dynamic.new
d.anything  # => Called anything with []
d.foo(1, 2) # => Called foo with [1, 2]
```

## Performance Tips

```ruby
# avoid creating objects in hot paths
# use symbols for method names

# memoization
def expensive_calc(n)
  @cache ||= {}
  @cache[n] ||= begin
    # expensive calculation
    n * n
  end
end

# or use ||= for simple cases
def greeting
  @greeting ||= "Hello, World!"
end
```

## کد این جلسه

`code/main.rb` — دمو methods.
