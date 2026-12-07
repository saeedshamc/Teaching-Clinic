# پاسخ تمرین‌های جلسه ۵۹

## آسان
```ruby
t = Time.now
puts t.year
puts t.month
# no setters — build a new Time:
Time.new(t.year + 1, t.month, t.day, t.hour, t.min, t.sec)
```

### ۲. strftime
```ruby
t.strftime("%Y-%m-%d")
t.strftime("%I:%M %p")
t.strftime("%A, %B %d, %Y")
```

## متوسط
```ruby
Time.parse("2024-01-15 10:30:45")
Time.iso8601("2024-01-15T10:30:45Z")
```

### ۴. Sorting
```ruby
times.sort
times.sort_by(&:hour)
```

### ۵. Duration
```ruby
def duration(seconds)
  hours = seconds / 3600
  minutes = (seconds % 3600) / 60
  "#{hours}h #{minutes}m #{seconds % 60}s"
end
```

## سخت
```ruby
class Reminder
  def due?(now = Time.now)
    # check if reminder is due
  end

  def next_occurrence(from = Time.now)
    # calculate next occurrence
  end
end
```

### ۷. Scheduling
```ruby
class Scheduler
  def initialize
    @reminders = []
  end

  def add_reminder(message, time, recurring = nil)
    @reminders << Reminder.new(message, time, recurring)
  end

  def due_reminders(now = Time.now)
    @reminders.select { |r| r.due?(now) }
  end
end
```
