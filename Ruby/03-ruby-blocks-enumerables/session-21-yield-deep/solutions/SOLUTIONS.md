# پاسخ تمرین‌های جلسه ۲۱

## آسان
```ruby
def process
  yield 1
  yield 2
end
process { |x| puts x }
```

### ۲. block_given?
```ruby
def maybe
  if block_given?
    yield
  else
    puts "No block"
  end
end
```

## متوسط
```ruby
class MyIterator
  def each
    yield 1
    yield 2
  end
end
```

### ۴. Pass block
```ruby
def outer(&block)
  inner(&block)
end
def inner
  yield "Hello"
end
```

## سخت
```ruby
class Iterator
  def next
    return nil if @index >= @items.size
    @items[@index].tap { @index += 1 }
  end
end
```

### ۶. Iterator with state
```ruby
class Counter
  include Enumerable
  def initialize(limit)
    @limit = limit
  end
  def each
    count = 0
    while count < @limit
      yield count
      count += 1
    end
  end
end
```
