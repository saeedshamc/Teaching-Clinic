# پاسخ تمرین‌های جلسه ۷۰

## آسان
```ruby
require 'benchmark/ips'

Benchmark.ips do |x|
  x.report("method1") { method1 }
  x.report("method2") { method2 }
  x.compare!
end
```

### ۲. measure/realtime
```ruby
result = Benchmark.measure { sleep 0.1 }
puts result.real
time = Benchmark.realtime { sleep 0.1 }
```

## متوسط
```ruby
ObjectSpace.memsize_of(obj)
```

### ۴. GC.stat
```ruby
puts GC.stat[:heap_live_slots]
puts GC.stat[:heap_free_slots]
```

### ۵. Allocation
```ruby
def memory_usage
  GC.stat[:heap_live_slots]
end

before = memory_usage
# allocate
after = memory_usage
puts "Allocated: #{after - before}"
```

## سخت
```ruby
Benchmark.ips do |x|
  x.report("sort") { array.sort }
  x.report("sort_by") { array.sort_by { |i| i }
  }
end
```

### ۷. Memory leak
```ruby
def check_leak
  before = GC.stat[:heap_live_slots]
  # run code
  GC.start
  after = GC.stat[:heap_live_slots]
  after - before
end
```

### ۸. Profiler
```ruby
def time_method(name)
  start = Time.now
  yield
  puts "#{name}: #{(Time.now - start).round(4)}s"
end
```
