# جلسه ۱۸ — IO

## اهداف یادگیری
- File reading و writing
- File modes
- IO streams
- STDIN/STDOUT/STDERR
- File operations
- Error handling for IO

## File Reading و Writing

```ruby
# read entire file
content = File.read("file.txt")
lines = File.readlines("file.txt")

# write entire file
File.write("file.txt", "content")
File.write("file.txt", "line1\nline2\n")

# append
File.open("file.txt", "a") do |f|
  f.puts "New line"
end

# read line by line
File.open("file.txt", "r") do |f|
  f.each_line do |line|
    puts line
  end
end

# read char by char
File.open("file.txt", "r") do |f|
  f.each_char do |char|
    print char
  end
end

# read with encoding
content = File.read("file.txt", encoding: "UTF-8")
```

## File Modes

```ruby
# "r" — read only (default)
# "w" — write only (creates/truncates)
# "a" — append
# "r+" — read/write
# "w+" — write/read (creates/truncates)
# "a+" — append/read
# "rb" — read binary
# "wb" — write binary

File.open("file.txt", "r") { |f| puts f.read }
File.open("file.txt", "w") { |f| f.write("Hello") }
File.open("file.txt", "a") { |f| f.puts("Appended") }
File.open("file.txt", "rb") { |f| puts f.read.bytesize }
```

## IO Streams

```ruby
# STDIN — standard input
puts "Enter your name:"
name = gets.chomp
puts "Hello, #{name}!"

# STDOUT — standard output
$stdout.puts "Hello"
$stdout.print "No newline"
$stdout.write "Write"

# STDERR — standard error
$stderr.puts "Error message"
$stderr.print "Error"

# redirect STDERR to STDOUT
$stderr.reopen($stdout)

# custom IO
require 'stringio'
io = StringIO.new("Hello\nWorld\n")
io.each_line { |line| puts line }
```

## File Operations

```ruby
# check existence
File.exist?("file.txt")
File.file?("file.txt")
File.directory?("dir")
File.readable?("file.txt")
File.writable?("file.txt")
File.executable?("file.txt")

# file info
File.size("file.txt")
File.mtime("file.txt")
File.ctime("file.txt")
File.atime("file.txt")

# directory operations
Dir.exist?("dir")
Dir.mkdir("new_dir")
Dir.rmdir("empty_dir")
Dir.entries("dir")
Dir.glob("*.rb")
Dir.glob("**/*.rb")
Dir.chdir("dir") { |dir| puts Dir.pwd }
Dir.pwd
Dir.home

# rename/move
File.rename("old.txt", "new.txt")
FileUtils.mv("old.txt", "new.txt")
FileUtils.cp("src.txt", "dst.txt")
FileUtils.rm("file.txt")
FileUtils.rm_rf("dir")
```

## File.each_line vs File.readlines

```ruby
# File.readlines — loads entire file into memory
lines = File.readlines("large_file.txt")
lines.each { |line| process(line) }

# File.each_line — processes line by line (memory efficient)
File.open("large_file.txt") do |f|
  f.each_line do |line|
    process(line)
  end
end
```

## Binary IO

```ruby
# read binary
content = File.binread("image.png")

# write binary
File.binwrite("output.bin", data)

# read/write with mode
File.open("file.bin", "rb") do |f|
  data = f.read
end

File.open("file.bin", "wb") do |f|
  f.write(data)
end
```

## Temporary Files

```ruby
require 'tempfile'

# create temp file
temp = Tempfile.new("example")
temp.write("Hello")
temp.rewind
temp.read  # => "Hello"
temp.close
temp.unlink

# or use block
temp = Tempfile.new("example") do |f|
  f.write("Hello")
  f.rewind
  puts f.read
end
```

## Error Handling

```ruby
# file not found
begin
  content = File.read("nonexistent.txt")
rescue Errno::ENOENT => e
  puts "File not found: #{e.message}"
end

# permission denied
begin
  File.write("/root/file.txt", "data")
rescue Errno::EACCES => e
  puts "Permission denied: #{e.message}"
end

# is file/directory check
if File.exist?("file.txt")
  puts "File exists"
else
  puts "File not found"
end
```

## Performance Tips

```ruby
# use each_line for large files (memory efficient)
# use readlines for small files (simpler)
# use binread/binwrite for binary files
# use Tempfile for temporary files

# good — memory efficient
File.open("large_file.txt") do |f|
  f.each_line { |line| process(line) }
end

# bad — loads entire file
lines = File.readlines("large_file.txt")
lines.each { |line| process(line) }
```

## کد این جلسه

`code/main.rb` — دمو IO.
