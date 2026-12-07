# پاسخ تمرین‌های جلسه ۱۸

## آسان
```ruby
File.write("test.txt", "Hello")
content = File.read("test.txt")
```

### ۲. File modes
```ruby
File.open("file.txt", "r") { |f| f.read }
File.open("file.txt", "w") { |f| f.write("data") }
File.open("file.txt", "a") { |f| f.puts("line") }
```

## متوسط
```ruby
Dir.mkdir("new_dir")
Dir.entries("dir")
Dir.glob("*.rb")
```

### ۴. Tempfile
```ruby
require 'tempfile'
temp = Tempfile.new("example")
temp.write("data")
temp.rewind
temp.read
temp.close
temp.unlink
```

## سخت
```ruby
File.binread("file.bin")
File.binwrite("file.bin", data)
```

### ۶. Error handling
```ruby
begin
  File.read("nonexistent.txt")
rescue Errno::ENOENT => e
  puts "File not found"
end
```
