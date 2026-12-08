# پاسخ تمرین‌های جلسه ۹۶

## آسان

### ۱
```ruby
class Task
  def to_h
    { id: @id, title: @title, status: @status }
  end

  def self.from_h(h)
    new(h.transform_keys(&:to_sym))
  end
end
```

### ۲
```ruby
class TaskStorage
  def initialize(path)
    @path = path
  end

  def load
    return [] unless File.exist?(@path)
    JSON.parse(File.read(@path)).map { |h| Task.from_h(h) }
  end

  def save(tasks)
    File.write(@path, JSON.pretty_generate(tasks.map(&:to_h)))
  end
end
```

## متوسط

### ۳
```ruby
def cmd_list(args)
  status = args.find { |a| Task::STATUSES.include?(a) }
  tasks = status ? storage.by_status(status) : storage.all
  tasks.each { |t| puts t }
end
```

### ۴
```ruby
def cmd_stats
  stats = storage.stats
  puts "Total: #{stats[:total]}"
  puts "Done: #{stats[:done]}"
  puts "Pending: #{stats[:pending]}"
end
```

## سخت

### ۵
```ruby
def cmd_search(args)
  query = args.join(" ").downcase
  tasks = storage.all.select do |t|
    t.title.downcase.include?(query) || t.description.downcase.include?(query)
  end
  tasks.each { |t| puts t }
end
```

### ۶
```ruby
def cmd_export(args)
  format = args.first || "json"
  case format
  when "csv"
    puts "id,title,status,priority"
    storage.all.each { |t| puts "#{t.id},#{t.title},#{t.status},#{t.priority}" }
  when "markdown"
    storage.all.each { |t| puts "- [#{t.status == 'done' ? 'x' : ' '}] #{t.title}" }
  end
end
```
