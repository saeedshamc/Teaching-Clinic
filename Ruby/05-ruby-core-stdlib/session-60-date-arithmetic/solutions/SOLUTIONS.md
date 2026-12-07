# پاسخ تمرین‌های جلسه ۶۰

## آسان
```ruby
d = Date.new(2024, 1, 15)
d + 1   # next day
d - 1   # previous day
d >> 1  # next month
d << 1  # previous month
d >> 12 # next year
```

### ۲. Date ranges
```ruby
(start_date..end_date).each { |d| puts d }
start_date.step(end_date, 7) { |d| puts d }
```

## متوسط
```ruby
def business_day?(date)
  date.wday >= 1 && date.wday <= 5 && !holiday?(date)
end
```

### ۴. Recurring
```ruby
def monthly_dates(start, count)
  (0...count).map { |i| start >> i }
end
```

### ۵. Validation
```ruby
def valid_date?(y, m, d)
  Date.new(y, m, d)
  true
rescue ArgumentError
  false
end
```

## سخت
```ruby
def add_business_days(start_date, days)
  current = start_date
  added = 0
  while added < days
    current += 1
    added += 1 if business_day?(current)
  end
  current
end
```

### ۷. Age
```ruby
age = on_date.year - birth_date.year
birthday_passed = on_date.month > birth_date.month ||
                  (on_date.month == birth_date.month && on_date.day >= birth_date.day)
age -= 1 unless birthday_passed
```
