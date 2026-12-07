# پاسخ تمرین‌های جلسه ۶۳

## آسان
```ruby
case value
in Integer => n
  puts "Integer: #{n}"
in String => s
  puts "String: #{s}"
end
```

### ۲. Array patterns
```ruby
case point
in [x, y]
  puts "x: #{x}, y: #{y}"
in [x, *rest]
  puts "first: #{x}, rest: #{rest.inspect}"
end
```

## متوسط
```ruby
case person
in { name: String => name, age: Integer => age }
  puts "#{name} is #{age}"
end
```

### ۴. Guards
```ruby
case number
in Integer => n if n > 0
  puts "Positive"
in Integer => n if n < 0
  puts "Negative"
end
```

### ۵. Alternatives
```ruby
case status
in :active | :pending
  puts "Active"
in :inactive | :archived
  puts "Inactive"
end
```

## سخت
```ruby
case data
in { user: { name: String => name }, posts: [*, { title: String => last }] }
  puts "#{name}, last post: #{last}"
end
```

### ۷. API parser
```ruby
case response
in { status: "success", data: { users: [*users] } }
  users.each { |u| puts u[:name] }
in { status: "error", error: String => error }
  puts "Error: #{error}"
end
```

### ۸. Config validator
```ruby
def validate_config(config)
  case config
  in { host: String, port: Integer => port } if port > 0 && port < 65536
    { valid: true }
  else
    { valid: false }
  end
end
```
