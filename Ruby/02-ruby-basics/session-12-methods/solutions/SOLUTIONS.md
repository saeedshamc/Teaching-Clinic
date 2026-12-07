# پاسخ تمرین‌های جلسه ۱۲

## آسان
```ruby
def greet(name, greeting = "Hello")
  puts "#{greeting}, #{name}"
end
```

### ۲. Keyword arguments
```ruby
def greet(name:, age: 0)
  puts "#{name}, #{age}"
end
```

## متوسط
```ruby
def each_item
  yield 1
  yield 2
  yield 3
end
each_item { |x| puts x }
```

### ۴. Early return
```ruby
def check(age)
  return "Too young" if age < 18
  "Adult"
end
```

## سخت
```ruby
def method_missing(name, *args)
  puts "Called #{name}"
end
```

### ۶. Memoization
```ruby
def expensive(n)
  @cache ||= {}
  @cache[n] ||= n * n
end
```
