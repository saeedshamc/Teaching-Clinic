# پاسخ تمرین‌های جلسه ۴۹

## آسان
```ruby
class MyCollection
  include Enumerable
  def initialize(items = []); @items = items; end
  def each(&block); @items.each(&block); end
end
```

### ۲. map/select
```ruby
collection.map { |x| x * 2 }
collection.select(&:even?)
```

## متوسط
```ruby
def each(&block)
  @items.select(&:valid?).each(&block)
end
```

### ۴. Tree traversal
```ruby
class TreeNode
  include Enumerable
  def each(&block)
    yield @value
    @children.each { |c| c.each(&block) }
  end
end
```

## سخت
```ruby
class InfiniteSequence
  include Enumerable
  def each
    loop do
      yield @current
      @current += 1
    end
  end
end
```

### ۶. Result set
```ruby
class ResultSet
  include Enumerable
  def each(&block); @rows.each(&block); end
end
```
