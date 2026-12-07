# پاسخ تمرین‌های جلسه ۶۹

## آسان
```ruby
catch(:done) do
  throw(:done, "early exit")
end
```

### ۲. Nested catch
```ruby
catch(:outer) do
  catch(:inner) do
    throw(:inner, "value")
  end
end
```

## متوسط
```ruby
def process(user)
  catch(:invalid) do
    throw(:invalid, "error") if invalid?(user)
    { success: true }
  end || { success: false }
end
```

### ۴. Loop break
```ruby
def find_pair(numbers, target)
  catch(:found) do
    numbers.each_with_index do |a, i|
      numbers.each_with_index do |b, j|
        next if i >= j
        throw(:found, [a, b]) if a + b == target
      end
    end
    nil
  end
end
```

### ۵. Comparison
```ruby
# throw/catch — non-local exit (not error)
# raise/rescue — error handling
```

## سخت
```ruby
class StateMachine
  def transition(event)
    catch(:invalid) do
      new_state = @transitions[@state][event]
      throw(:invalid) unless new_state
      @state = new_state
    end
  end
end
```

### ۷. Generator
```ruby
class Generator
  def initialize(&block)
    @fiber = Fiber.new { block.call(self) }
  end

  def yield(value)
    Fiber.yield(value)
  end

  def next
    @fiber.resume
  end
end
```

### ۸. Transaction
```ruby
def transaction
  catch(:rollback) do
    operations.each(&:call)
    :committed
  end || :rolled_back
end
```
