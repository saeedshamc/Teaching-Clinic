# پاسخ تمرین‌های جلسه ۱۰

## آسان
```ruby
if age >= 18
  puts "Adult"
else
  puts "Minor"
end
```

### ۲. Unless
```ruby
unless user.admin?
  puts "Not admin"
end
```

## متوسط
```ruby
case score
when 90..100 then "A"
when 80...90 then "B"
else "F"
end
```

### ۴. Ternary
```ruby
status = age >= 18 ? "Adult" : "Minor"
```

## سخت
```ruby
# safe navigation
name = user&.profile&.name
```

### ۶. Truthiness
```ruby
puts 0 ? "truthy" : "falsy"      # truthy!
puts "" ? "truthy" : "falsy"     # truthy!
puts nil ? "truthy" : "falsy"    # falsy
puts false ? "truthy" : "falsy"  # falsy
```
