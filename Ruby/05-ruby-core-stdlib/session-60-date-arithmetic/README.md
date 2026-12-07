# جلسه ۶۰ — Date arithmetic

## اهداف یادگیری
- Date arithmetic (+/- days, weeks, months, years)
- Date ranges و iteration
- Business days و holidays
- Recurring date patterns
- Date validation
- Practical use cases

## Date Arithmetic

```ruby
require 'date'

d = Date.new(2024, 1, 15)

# add/subtract days
d + 1   # => 2024-01-16
d - 1   # => 2024-01-14
d + 7   # => 2024-01-22 (1 week)
d - 7   # => 2024-01-08 (1 week ago)
d + 30  # => 2024-02-14 (30 days)

# add/subtract months
d >> 1   # => 2024-02-15 (1 month later)
d << 1   # => 2023-12-15 (1 month ago)
d >> 3   # => 2024-04-15 (3 months later)
d << 6   # => 2023-07-15 (6 months ago)

# add/subtract years
d >> 12  # => 2025-01-15 (1 year later)
d << 12  # => 2023-01-15 (1 year ago)
d >> 24  # => 2026-01-15 (2 years later)

# careful with month-end dates
d = Date.new(2024, 1, 31)
puts d >> 1  # => 2024-02-29 (leap year)
d = Date.new(2023, 1, 31)
puts d >> 1  # => 2023-02-28 (clamped to last day)
```

## Date Ranges و Iteration

```ruby
require 'date'

# date range
start_date = Date.new(2024, 1, 1)
end_date = Date.new(2024, 1, 31)

(start_date..end_date).each do |date|
  puts date  # => 2024-01-01, 2024-01-02, ..., 2024-01-31
end

# step iteration
start_date.step(end_date, 7) do |date|
  puts date  # => every 7 days
end

# count days in range
days = (end_date - start_date).to_i + 1
puts "Days: #{days}"  # => 31

# business days in range
def business_days(start_date, end_date)
  count = 0
  current = start_date
  while current <= end_date
    count += 1 if current.wday >= 1 && current.wday <= 5  # Mon-Fri
    current += 1
  end
  count
end

puts "Business days in Jan 2024: #{business_days(start_date, end_date)}"
```

## Business Days و Holidays

```ruby
require 'date'

class BusinessCalendar
  attr_reader :holidays

  def initialize(holidays = [])
    @holidays = holidays.map { |d| d.is_a?(String) ? Date.parse(d) : d }
  end

  def business_day?(date)
    date.wday >= 1 && date.wday <= 5 && !holiday?(date)
  end

  def holiday?(date)
    @holidays.include?(date)
  end

  def add_business_days(date, days)
    current = date
    added = 0

    while added < days
      current += 1
      added += 1 if business_day?(current)
    end

    current
  end

  def business_days_between(start_date, end_date)
    count = 0
    current = start_date
    while current <= end_date
      count += 1 if business_day?(current)
      current += 1
    end
    count
  end
end

# Example holidays
holidays = [
  Date.new(2024, 1, 1),   # New Year's Day
  Date.new(2024, 3, 20),  # Nowruz
  Date.new(2024, 12, 25)  # Christmas
]

calendar = BusinessCalendar.new(holidays)

puts "Jan 1, 2024 business day? #{calendar.business_day?(Date.new(2024, 1, 1))}"  # false (holiday)
puts "Jan 2, 2024 business day? #{calendar.business_day?(Date.new(2024, 1, 2))}"  # true
puts "Jan 6, 2024 business day? #{calendar.business_day?(Date.new(2024, 1, 6))}"  # false (Saturday)

# add 5 business days
start = Date.new(2024, 1, 1)  # Monday, holiday
result = calendar.add_business_days(start, 5)
puts "5 business days after Jan 1: #{result}"  # => Jan 8 (skipping weekend + holiday)
```

## Recurring Date Patterns

```ruby
require 'date'

# daily recurrence
def daily_dates(start_date, count)
  (0...count).map { |i| start_date + i }
end

# weekly recurrence (same day of week)
def weekly_dates(start_date, count)
  (0...count).map { |i| start_date + (i * 7) }
end

# monthly recurrence (same day of month)
def monthly_dates(start_date, count)
  (0...count).map do |i|
    month = start_date.month + i
    year = start_date.year + (month - 1) / 12
    month = ((month - 1) % 12) + 1
    day = [start_date.day, Date.new(year, month, -1).day].min  # clamp to last day
    Date.new(year, month, day)
  end
end

# yearly recurrence
def yearly_dates(start_date, count)
  (0...count).map { |i| start_date >> (i * 12) }
end

start = Date.new(2024, 1, 15)

puts "Daily (5): #{daily_dates(start, 5).inspect}"
puts "Weekly (4): #{weekly_dates(start, 4).inspect}"
puts "Monthly (6): #{monthly_dates(start, 6).inspect}"
puts "Yearly (3): #{yearly_dates(start, 3).inspect}"
```

## Date Validation

```ruby
require 'date'

def valid_date?(year, month, day)
  Date.new(year, month, day)
  true
rescue ArgumentError
  false
end

puts valid_date?(2024, 2, 29)  # => true (leap year)
puts valid_date?(2023, 2, 29)  # => false (not leap year)
puts valid_date?(2024, 13, 1)  # => false (invalid month)
puts valid_date?(2024, 1, 32)  # => false (invalid day)

# leap year check
def leap_year?(year)
  (year % 4 == 0 && year % 100 != 0) || (year % 400 == 0)
end

puts leap_year?(2024)  # => true
puts leap_year?(2023)  # => false
puts leap_year?(2000)  # => true
puts leap_year?(1900)  # => false

# days in month
def days_in_month(year, month)
  Date.new(year, month, -1).day
end

puts days_in_month(2024, 2)  # => 29 (leap year)
puts days_in_month(2023, 2)  # => 28
puts days_in_month(2024, 4)  # => 30
```

## Practical Use Cases

### Age Calculation

```ruby
require 'date'

def calculate_age(birth_date, on_date = Date.today)
  age = on_date.year - birth_date.year
  birthday_passed = on_date.month > birth_date.month ||
                    (on_date.month == birth_date.month && on_date.day >= birth_date.day)
  age -= 1 unless birthday_passed
  age
end

puts calculate_age(Date.new(1990, 5, 15))  # => current age
```

### Deadline Calculator

```ruby
def add_business_days(start_date, days)
  current = start_date
  added = 0

  while added < days
    current += 1
    added += 1 if current.wday >= 1 && current.wday <= 5
  end

  current
end

# 5 business days from Jan 1, 2024
start = Date.new(2024, 1, 1)
deadline = add_business_days(start, 5)
puts "Deadline: #{deadline}"  # => Jan 8, 2024
```

### Date Range Generator

```ruby
def date_range(start_date, end_date, step = 1)
  dates = []
  current = start_date
  while current <= end_date
    dates << current
    current += step
  end
  dates
end

# every 7 days in January
puts date_range(Date.new(2024, 1, 1), Date.new(2024, 1, 31), 7).inspect
```

## کد این جلسه

`code/main.rb` — دمو Date arithmetic.
