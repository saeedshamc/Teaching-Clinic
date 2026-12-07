# پاسخ تمرین‌های جلسه ۶۴

## آسان
```ruby
str = "سلام دنیا"
puts str.length   # => 9 (characters)
puts str.bytesize # => 17 (bytes)
```

### ۲. Encoding
```ruby
str = "café".dup.force_encoding("ISO-8859-1")
utf8 = str.encode("UTF-8")
```

## متوسط
```ruby
str1.unicode_normalize(:nfc) == str2.unicode_normalize(:nfc)
```

### ۴. Grapheme
```ruby
str.grapheme_clusters.length  # => 1 for family emoji
str.grapheme_clusters[0]      # => full emoji
```

### ۵. Truncate
```ruby
def truncate(str, length, omission = "...")
  return str if str.length <= length
  str[0, length - omission.length] + omission
end
```

## سخت
```ruby
def word_wrap(str, width)
  words = str.split(/\s+/)
  lines = []
  current = ""
  words.each do |word|
    if current.empty?
      current = word
    elsif current.length + 1 + word.length <= width
      current += " " + word
    else
      lines << current
      current = word
    end
  end
  lines << current unless current.empty?
  lines
end
```

### ۷. Encoding detector
```ruby
def detect_encoding(str)
  str.encoding
rescue
  "unknown"
end
```

### ۸. File converter
```ruby
content = File.read("input.txt", encoding: "ISO-8859-1")
File.write("output.txt", content.encode("UTF-8"))
```
