# جلسه ۵۹ — Time advanced

## اهداف یادگیری
- Time methods عمیق
- Time parsing و formatting پیشرفته
- Time zones و DST
- Time comparisons و sorting
- Time ranges و durations
- Practical scheduling و reminders

## Time Methods عمیق

```ruby
now = Time.now

# getters
puts now.year      # => 2024
puts now.month     # => 1
puts now.day       # => 15
puts now.hour      # => 10
puts now.min       # => 30
puts now.sec       # => 45
puts now.usec      # => microseconds
puts now.nsec      # => nanoseconds
puts now.wday      # => 2 (Tuesday, 0=Sunday)
puts now.yday      # => 15 (day of year)
puts now.zone      # => "IRST"
puts now.utc_offset # => 12600
puts now.dst?      # => false

# Time has no setters — construct a new Time instead
t = Time.new(2024, 1, 15, 10, 30, 45)
puts Time.new(t.year + 1, t.month, t.day, t.hour, t.min, t.sec)  # => 2025-01-15 10:30:45
puts Time.new(t.year, 6, t.day, t.hour, t.min, t.sec)            # => 2024-06-15 10:30:45
```

## Time Parsing

```ruby
require 'time'

# various formats
t = Time.parse("2024-01-15 10:30:45")
puts t  # => 2024-01-15 10:30:45 +0330

t = Time.parse("January 15, 2024 10:30 AM")
puts t  # => 2024-01-15 10:30:00 +0330

t = Time.parse("15/01/2024")
puts t  # => 2024-01-15 00:00:00 +0330

# ISO8601
t = Time.iso8601("2024-01-15T10:30:45Z")
puts t  # => 2024-01-15 10:30:45 UTC

t = Time.iso8601("2024-01-15T10:30:45+03:30")
puts t  # => 2024-01-15 10:30:45 +0330

# RFC2822
t = Time.rfc2822("Mon, 15 Jan 2024 10:30:45 +0330")
puts t

# XML Schema
t = Time.xmlschema("2024-01-15T10:30:45+03:30")
puts t
```

## Time Formatting

```ruby
now = Time.now

# strftime format codes
puts now.strftime("%Y-%m-%d")      # => 2024-01-15
puts now.strftime("%H:%M:%S")      # => 10:30:45
puts now.strftime("%I:%M %p")      # => 10:30 AM
puts now.strftime("%A, %B %d, %Y") # => Monday, January 15, 2024
puts now.strftime("%d/%m/%Y")      # => 15/01/2024
puts now.strftime("%m/%d/%Y")      # => 01/15/2024
puts now.strftime("%Y-%m-%dT%H:%M:%S%z") # => 2024-01-15T10:30:45+0330
puts now.strftime("%s")            # => unix timestamp
puts now.strftime("%j")            # => day of year (001-366)
puts now.strftime("%U")            # => week number (Sunday start)
puts now.strftime("%W")            # => week number (Monday start)
puts now.strftime("%%")            # => literal %

# common formats
def format_time(time, format = :default)
  case format
  when :iso8601
    time.strftime("%Y-%m-%dT%H:%M:%S%z")
  when :rfc2822
    time.rfc2822
  when :short
    time.strftime("%m/%d/%Y %I:%M %p")
  when :long
    time.strftime("%A, %B %d, %Y at %I:%M %p")
  when :time_only
    time.strftime("%H:%M:%S")
  when :date_only
    time.strftime("%Y-%m-%d")
  else
    time.to_s
  end
end
```

## Time Zones و DST

```ruby
# UTC
t = Time.now.utc
puts t.zone  # => "UTC"

# local time
t = Time.now
puts t.zone  # => "IRST" or local

# convert to specific offset
t = Time.now.getlocal("+03:30")
puts t

# DST check
t = Time.new(2024, 7, 15)  # summer
puts t.dst?  # => true (if DST observed)

t = Time.new(2024, 1, 15)  # winter
puts t.dst?  # => false

# timezone database (requires tzinfo gem)
# Time.find_zone("America/New_York")
# Time.find_zone("Asia/Tehran")
```

## Time Comparisons و Sorting

```ruby
times = [
  Time.new(2024, 1, 15, 10, 30),
  Time.new(2024, 1, 15, 9, 15),
  Time.new(2024, 1, 15, 11, 45),
  Time.new(2024, 1, 14, 23, 59)
]

# comparison
puts times[0] < times[1]  # => false
puts times[0] > times[1]  # => true
puts times[0] == times[1] # => false

# sort
sorted = times.sort
puts sorted

# sort by specific attribute
sorted = times.sort_by(&:hour)
puts sorted

# min/max
puts times.min  # => earliest
puts times.max  # => latest
```

## Time Ranges و Durations

```ruby
# time range
start_time = Time.new(2024, 1, 15, 9, 0)
end_time = Time.new(2024, 1, 15, 17, 0)

puts "Start: #{start_time}"
puts "End: #{end_time}"
puts "Duration: #{(end_time - start_time) / 3600} hours"

# duration helpers
def duration(seconds)
  hours = seconds / 3600
  minutes = (seconds % 3600) / 60
  secs = seconds % 60

  if hours > 0
    "#{hours}h #{minutes}m #{secs}s"
  elsif minutes > 0
    "#{minutes}m #{secs}s"
  else
    "#{secs}s"
  end
end

puts duration(3661)  # => "1h 1m 1s"
puts duration(125)   # => "2m 5s"
puts duration(45)    # => "45s"
```

## Practical Scheduling

```ruby
class Reminder
  attr_reader :message, :time, :recurring

  def initialize(message, time, recurring = nil)
    @message = message
    @time = time
    @recurring = recurring  # :daily, :weekly, :monthly
  end

  def due?(now = Time.now)
    return false if now < @time

    case @recurring
    when :daily
      now.hour == @time.hour && now.min == @time.min
    when :weekly
      now.wday == @time.wday && now.hour == @time.hour && now.min == @time.min
    when :monthly
      now.day == @time.day && now.hour == @time.hour && now.min == @time.min
    else
      now >= @time
    end
  end

  def next_occurrence(from = Time.now)
    return @time if @time > from

    case @recurring
    when :daily
      next_day = from + 86400
      Time.new(next_day.year, next_day.month, next_day.day, @time.hour, @time.min)
    when :weekly
      days_ahead = (@time.wday - from.wday) % 7
      days_ahead = 7 if days_ahead == 0
      next_week = from + (days_ahead * 86400)
      Time.new(next_week.year, next_week.month, next_week.day, @time.hour, @time.min)
    when :monthly
      next_month = from >> 1
      Time.new(next_month.year, next_month.month, @time.day, @time.hour, @time.min)
    else
      @time
    end
  end
end
```

## کد این جلسه

`code/main.rb` — دمو Time advanced.
