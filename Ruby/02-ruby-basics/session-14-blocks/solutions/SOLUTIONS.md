# پاسخ تمرین‌های جلسه ۱۴

## آسان
```ruby
[1, 2, 3].each { |x| puts x }
[1, 2, 3].each do |x|
  puts x
end
```

### ۲. yield vs &block
```ruby
def with_yield
  yield
end

def with_block(&block)
  block.call
end
```

## متوسط
```ruby
class Deck
  def each
    @cards.each { |card| yield card }
  end
end
```

### ۴. Transaction
```ruby
def transaction(&block)
  begin
    yield
    puts "Committed"
  rescue => e
    puts "Rolled back"
  end
end
```

## سخت
```ruby
def benchmark
  start = Time.now
  yield
  puts "Took #{Time.now - start}s"
end
```

### ۶. Custom Enumerable
```ruby
class MyRange
  include Enumerable
  def each
    yield 1
    yield 2
  end
end
MyRange.new.map { |x| x * 2 }
```
