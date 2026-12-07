# پاسخ تمرین‌های جلسه ۶۲

## آسان
```ruby
text.scan(/\d+/)                    # => ["123", "456"]
text.scan(/(\w+):/) { |m| m[0] }   # => ["name", "age"]
text.scan(/(\w+):(\d+)/)            # => [["John", "30"]]
```

### ۲. Named captures
```ruby
match = text.match(/(?<date>\d{4}-\d{2}-\d{2}) (?<time>\d{2}:\d{2}:\d{2})/)
match[:date]
match[:time]
```

## متوسط
```ruby
text.match(/(\w+) \1/)  # backreference
text.match(/hello/i)    # case-insensitive
text.match(/^line$/m)   # multiline
```

### ۴. Modifiers
```ruby
t.match(/hello/i)   # i = case-insensitive
t.match(/^line$/m)  # m = multiline
t.match(/\A\s*\w+\s*\z/x)  # x = extended
```

### ۵. String#[].
```ruby
text[/\d{4}-\d{2}-\d{2}/]  # => "2024-01-15"
text.match(/(\d+)-(\d+)/)[1]  # => "2024"
```

## سخت
```ruby
pattern = /(?<date>\d{4}-\d{2}-\d{2}) (?<time>\d{2}:\d{2}:\d{2}) (?<level>\w+) \[(?<source>\w+)\] (?<message>.+)/
```

### ۷. URL extractor
```ruby
url.match(%r{(?<protocol>https?)://(?<host>[^/]+)(?<path>/[^?]*)?(?<query>\?.*)?})
```

### ۸. CSV parser
```ruby
line.strip.split(",")
```
