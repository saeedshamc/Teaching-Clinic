# پاسخ تمرین‌های جلسه ۷۱

## آسان
```ruby
require 'logger'
logger = Logger.new(STDOUT)
logger.debug("Message")
```

### ۲. Print debugging
```ruby
puts "DEBUG: var=#{var}"
p variable
pp variable
```

## متوسط
```ruby
trace_point = TracePoint.new(:call, :return) do |tp|
  puts "#{tp.event}: #{tp.method_id}"
end
trace_point.enable
# code
trace_point.disable
```

### ۴. Backtrace
```ruby
rescue => e
  puts e.backtrace.first(10)
end
```

### ۵. Assertions
```ruby
raise "Invalid" unless data.is_a?(Array)
raise "Empty" if data.empty?
```

## سخت
```ruby
class Debugger
  def add_breakpoint(file, line)
    @breakpoints << [file, line]
  end

  def trace(&block)
    hook = TracePoint.new(:line) do |tp|
      if @breakpoints.any? { |f, l| f == tp.path && l == tp.lineno }
        puts "Breakpoint: #{tp.path}:#{tp.lineno}"
      end
    end
    hook.enable
    block.call
    hook.disable
  end
end
```

### ۷. Profiler
```ruby
def profile(name)
  start = Time.now
  yield
  puts "#{name}: #{(Time.now - start).round(4)}s"
end
```

### ۸. Workflow
```ruby
# 1. Reproduce bug
# 2. Isolate with logging
# 3. Add breakpoints
# 4. Inspect state
# 5. Fix and verify
```
