# پاسخ تمرین‌های جلسه ۵۰

## آسان
```ruby
class Vector
  def +(other)
    Vector.new(@x + other.x, @y + other.y)
  end
end
```

### ۲. <=>
```ruby
def <=>(other)
  @amount <=> other.amount
end
```

## متوسط
```ruby
def [](row, col); @data[row][col]; end
def []=(row, col, value); @data[row][col] = value; end
```

### ۴. Unary
```ruby
def -@; Temperature.new(-@celsius); end
def !; @celsius == 0; end
```

## سخت
```ruby
def ==(field, value)
  @conditions << {field: field, value: value}
  self
end
```

### ۶. Math parser
```ruby
class Number
  def +(other); Number.new(@value + other.value); end
end
```
