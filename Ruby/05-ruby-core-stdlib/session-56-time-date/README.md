# جلسه ۵۶ — Time و Date/DateTime

## اهداف یادگیری
- Time class برای time manipulation
- Date و DateTime برای date handling
- Parsing و formatting dates
- Time arithmetic
- Time zones
- Practical use cases

## Time Class

```ruby
require 'time'

# current time
now = Time.now
puts now                    # => 2024-01-15 10:30:45 +0330
puts now.year               # => 2024
puts now.month              # => 1
puts now.day                # => 15
puts now.hour               # => 10
puts now.min                # => 30
puts now.sec                # => 45
puts now.wday               # => 2 (Tuesday, 0=Sunday)
puts now.yday               # => 15 (day of year)
puts now.zone               # => IRST
puts now.utc_offset         # => 12600

# create time
t = Time.new(2024, 1, 15, 10, 30, 45)
puts t

# parse time
require 'time'
t = Time.parse("2024-01-15 10:30:45")
puts t

t = Time.iso8601("2024-01-15T10:30:45Z")
puts t

# format time
puts now.strftime("%Y-%m-%d %H:%M:%S")
puts now.strftime("%A, %B %d, %Y")
puts now.strftime("%I:%M %p")
```

## Time Arithmetic

```ruby
now = Time.now

# add/subtract seconds
future = now + 3600  # 1 hour later
past = now - 86400   # 1 day ago

# add/subtract with duration
require 'active_support/core_ext/numeric/time' rescue nil

# manual duration
one_hour = 3600
one_day = 86400
one_week = 604800

puts (now + one_hour).strftime("%H:%M")
puts (now - one_day).strftime("%Y-%m-%d")

# difference between times
t1 = Time.new(2024, 1, 1)
t2 = Time.new(2024, 1, 15)
diff = t2 - t1
puts "Days between: #{diff / 86400}"  # => 14.0
```

## Time Zones

```ruby
# UTC
utc = Time.now.utc
puts utc.zone  # => UTC

# local time
local = Time.now
puts local.zone  # => IRST (or local)

# convert between zones
t = Time.now
puts t.utc
puts t.getlocal("+03:30")

# with timezone offset
t = Time.new(2024, 1, 15, 10, 30, 45, "+03:30")
puts t
puts t.utc  # converted to UTC
```

## Date Class

```ruby
require 'date'

# current date
today = Date.today
puts today                    # => 2024-01-15
puts today.year               # => 2024
puts today.month              # => 1
puts today.day                # => 15
puts today.wday               # => 2 (Tuesday)
puts today.yday               # => 15

# create date
d = Date.new(2024, 1, 15)
puts d

# parse date
d = Date.parse("2024-01-15")
puts d

# format date
puts today.strftime("%Y-%m-%d")
puts today.strftime("%A, %B %d, %Y")
puts today.strftime("%d/%m/%Y")

# date arithmetic
tomorrow = today + 1
next_week = today + 7
last_month = today << 1  # subtract 1 month
next_month = today >> 1  # add 1 month

puts tomorrow  # => 2024-01-16
puts next_week # => 2024-01-22
puts last_month # => 2023-12-15
puts next_month # => 2024-02-15
```

## DateTime Class

```ruby
require 'date'

# DateTime includes both date and time
dt = DateTime.now
puts dt                    # => 2024-01-15T10:30:45+03:30
puts dt.year               # => 2024
puts dt.hour               # => 10
puts dt.min                # => 30
puts dt.sec                # => 45

# create DateTime
dt = DateTime.new(2024, 1, 15, 10, 30, 45)
puts dt

# parse ISO8601
dt = DateTime.iso8601("2024-01-15T10:30:45+03:30")
puts dt

# convert to Time
time = dt.to_time
puts time

# convert to Date
date = dt.to_date
puts date
```

## Practical Patterns

### Age Calculation

```ruby
require 'date'

birth_date = Date.new(1990, 5, 15)
today = Date.today

age = today.year - birth_date.year
birthday_passed = today.month > birth_date.month ||
                  (today.month == birth_date.month && today.day >= birth_date.day)
age -= 1 unless birthday_passed  # adjust for birthday not yet reached

puts "Age: #{age}"
```

### Business Days

```ruby
require 'date'

def business_days_between(start_date, end_date)
  count = 0
  current = start_date
  while current < end_date
    count += 1 if current.wday >= 1 && current.wday <= 5  # Mon-Fri
    current += 1
  end
  count
end

start = Date.new(2024, 1, 1)
end_date = Date.new(2024, 1, 31)
puts "Business days: #{business_days_between(start, end_date)}"
```

### Date Formatting

```ruby
def format_date(date, format = :long)
  case format
  when :short
    date.strftime("%m/%d/%Y")
  when :long
    date.strftime("%A, %B %d, %Y")
  when :iso
    date.strftime("%Y-%m-%d")
  when :us
    date.strftime("%m/%d/%Y")
  else
    date.to_s
  end
end

puts format_date(Date.today, :short)  # => 01/15/2024
puts format_date(Date.today, :long)   # => Monday, January 15, 2024
puts format_date(Date.today, :iso)    # => 2024-01-15
```

## کد این جلسه

`code/main.rb` — دمو Time و Date.
