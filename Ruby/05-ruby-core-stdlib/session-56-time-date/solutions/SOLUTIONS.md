# پاسخ تمرین‌های جلسه ۵۶

## آسان
```ruby
now = Time.now
puts now.strftime("%Y-%m-%d")
today = Date.today
puts today.strftime("%A, %B %d, %Y")
```

### ۲. strftime
```ruby
now.strftime("%Y-%m-%d %H:%M:%S")
now.strftime("%I:%M %p")
```

## متوسط
```ruby
future = now + 3600
past = now - 86400
```

### ۴. Date arithmetic
```ruby
tomorrow = today + 1
next_month = today >> 1
last_month = today << 1
```

## سخت
```ruby
age = today.year - birth_date.year
birthday_passed = today.month > birth_date.month ||
                  (today.month == birth_date.month && today.day >= birth_date.day)
age -= 1 unless birthday_passed
```

### ۶. Business days
```ruby
def business_days_between(start_date, end_date)
  count = 0
  current = start_date
  while current < end_date
    count += 1 if current.wday >= 1 && current.wday <= 5
    current += 1
  end
  count
end
```
