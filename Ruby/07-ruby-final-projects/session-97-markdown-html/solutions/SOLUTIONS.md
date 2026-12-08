# پاسخ تمرین‌های جلسه ۹۷

## آسان

### ۱
```ruby
text = text.gsub(/~~([^~]+)~~/, '<del>\1</del>')
```

### ۲
```ruby
# CGI.escapeHTML handles this
input = "<script>alert('xss')</script>"
result = CGI.escapeHTML(input)
# "&lt;script&gt;alert('xss')&lt;/script&gt;"
```

## متوسط

### ۳
```ruby
def handle_nested_list(line, depth)
  indent = line[/^\s*/].length
  content = line.strip.sub(/^[-*]\s*/, "")
  # Recursive or stack-based approach needed
end
```

### ۴
```ruby
def handle_blockquote(line)
  content = line.sub(/^>\s*/, "")
  @html << "<blockquote>#{inline_format(content)}</blockquote>"
end
```

## سخت

### ۵
```ruby
def handle_table(lines)
  # Parse | col1 | col2 |
  # Generate <table><tr><th>...</th></tr></table>
end
```

### ۶
```ruby
def handle_horizontal_rule(line)
  @html << "<hr>" if line.strip == "---"
end
```
