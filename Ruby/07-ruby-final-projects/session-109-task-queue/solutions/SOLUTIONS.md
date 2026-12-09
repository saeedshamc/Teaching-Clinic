# پاسخ تمرین‌های جلسه ۱۰۹

## آسان

### ۱
```ruby
def to_json
  JSON.generate(to_h)
end

def self.from_json(json)
  data = JSON.parse(json, symbolize_names: true)
  task = new(data[:type], data[:payload], data[:priority], data[:max_attempts])
  task.instance_variable_set(:@id, data[:id])
  task.instance_variable_set(:@attempts, data[:attempts])
  task.instance_variable_set(:@status, data[:status].to_sym)
  task
end
```

### ۲
```ruby
def priority_groups
  @mutex.synchronize do
    {
      high: @queue.select { |t| t.priority >= 7 },
      medium: @queue.select { |t| t.priority >= 4 && t.priority < 7 },
      low: @queue.select { |t| t.priority < 4 }
    }
  end
end
```

## متوسط

### ۳
```ruby
def pause
  @paused = true
end

def resume
  @paused = false
end

# In worker loop:
next if @paused
```

### ۴
```ruby
def cancel(task_id)
  @mutex.synchronize do
    @queue.reject! { |t| t.id == task_id }
  end
end
```

## سخت

### ۵
```ruby
# Redis-backed queue
class RedisQueue
  def initialize(redis_url = "redis://localhost:6379/0")
    require 'redis'
    @redis = Redis.new(url: redis_url)
  end

  def push(task)
    @redis.lpush("queue:#{task.priority}", task.to_json)
  end

  def pop
    # Pop from highest priority queue
    [10, 5, 0].each do |priority|
      json = @redis.rpop("queue:#{priority}")
      return Task.from_json(json) if json
    end
    nil
  end
end
```

### ۶
```ruby
class TaskChain
  attr_reader :tasks

  def initialize
    @tasks = []
  end

  def add(task)
    @tasks << task
    self
  end

  def execute(queue)
    @tasks.each do |task|
      queue.enqueue(task.type, task.payload, task.priority)
    end
  end
end
```
