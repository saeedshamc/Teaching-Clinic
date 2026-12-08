# پاسخ تمرین‌های جلسه ۹۸

## آسان

### ۱
```ruby
when "NOTICE"
  puts "Notice: #{msg.message}"
when "TOPIC"
  puts "Topic changed: #{msg.params[1]}"
```

### ۲
```ruby
when "userinfo"
  send_message(channel, "#{sender} is #{msg.prefix}")
```

## متوسط

### ۳
```ruby
when "roll"
  sides = args.first&.to_i || 6
  result = rand(1..sides)
  send_message(channel, "#{sender} rolled #{result} (1-#{sides})")
```

### ۴
```ruby
def load_channels(config_path)
  YAML.load_file(config_path)["channels"] || []
end
```

## سخت

### ۵
```ruby
def log_message(msg)
  File.open("irc.log", "a") do |f|
    f.puts "[#{Time.now}] #{msg}"
  end
end
```

### ۶
```ruby
def rate_limited?(sender, command, limit = 5, window = 60)
  @rate_limits ||= Hash.new { |h, k| h[k] = [] }
  now = Time.now
  @rate_limits[[sender, command]].reject! { |t| now - t > window }
  return true if @rate_limits[[sender, command]].length >= limit
  @rate_limits[[sender, command]] << now
  false
end
```
