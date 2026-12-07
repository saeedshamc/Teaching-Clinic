# جلسه ۱۸ — IO Demo
puts "=== IO Demo ==="

# File read/write
puts "\n--- File Read/Write ---"
File.write("test.txt", "Hello\nWorld\n")
content = File.read("test.txt")
puts "Read: #{content.inspect}"

lines = File.readlines("test.txt")
puts "Lines: #{lines.inspect}"

File.open("test.txt", "a") do |f|
  f.puts "Appended line"
end
puts "After append: #{File.read("test.txt").inspect}"

# File modes
puts "\n--- File Modes ---"
File.open("test2.txt", "w") do |f|
  f.puts "Line 1"
  f.puts "Line 2"
end

File.open("test2.txt", "r") do |f|
  puts "Mode r: #{f.read.inspect}"
end

File.open("test2.txt", "a") do |f|
  f.puts "Line 3"
end

# File operations
puts "\n--- File Operations ---"
puts "File.exist?: #{File.exist?("test.txt")}"
puts "File.file?: #{File.file?("test.txt")}"
puts "File.size: #{File.size("test.txt")}"
puts "File.mtime: #{File.mtime("test.txt")}"

# Directory operations
puts "\n--- Directory Operations ---"
puts "Dir.exist?('.'): #{Dir.exist?(".")}"
puts "Dir.pwd: #{Dir.pwd}"
puts "Dir.entries('.'): #{Dir.entries(".").first(5).inspect}"
puts "Dir.glob('*.rb'): #{Dir.glob("*.rb").inspect}"

# STDIN/STDOUT/STDERR
puts "\n--- STDIN/STDOUT/STDERR ---"
$stdout.puts "This is STDOUT"
$stderr.puts "This is STDERR"

# Custom IO with StringIO
puts "\n--- StringIO ---"
require 'stringio'
io = StringIO.new("Hello\nWorld\n")
io.each_line { |line| puts "StringIO line: #{line.chomp}" }

# Binary IO
puts "\n--- Binary IO ---"
binary_data = "\x00\x01\x02\x03"
File.binwrite("binary.bin", binary_data)
read_data = File.binread("binary.bin")
puts "Binary size: #{read_data.bytesize}"
puts "Binary data: #{read_data.bytes.inspect}"

# Tempfile
puts "\n--- Tempfile ---"
require 'tempfile'
temp = Tempfile.new("example")
temp.write("Temp content")
temp.rewind
puts "Temp read: #{temp.read}"
temp.close
temp.unlink
puts "Temp file deleted"

# Error handling
puts "\n--- Error Handling ---"
begin
  File.read("nonexistent.txt")
rescue Errno::ENOENT => e
  puts "File not found: #{e.message}"
end

begin
  File.read("/root/file.txt")
rescue => e
  puts "Error: #{e.message}"
end

# Cleanup
File.delete("test.txt") if File.exist?("test.txt")
File.delete("test2.txt") if File.exist?("test2.txt")
File.delete("binary.bin") if File.exist?("binary.bin")

puts "\nSESSION18-OK"
