# پروژهٔ جلسه ۱۸ — File Manager Solution
puts "=== File Manager ==="

# File manager class
class FileManager
  def initialize(base_dir = ".")
    @base_dir = base_dir
  end

  def write(filename, content)
    path = File.join(@base_dir, filename)
    File.write(path, content)
    puts "  Written: #{path}"
  end

  def read(filename)
    path = File.join(@base_dir, filename)
    File.read(path)
  rescue Errno::ENOENT
    puts "  File not found: #{path}"
    nil
  end

  def append(filename, content)
    path = File.join(@base_dir, filename)
    File.open(path, "a") { |f| f.write(content) }
    puts "  Appended: #{path}"
  end

  def list(pattern = "*")
    Dir.glob(File.join(@base_dir, pattern)).map do |path|
      File.basename(path)
    end
  end

  def exists?(filename)
    File.exist?(File.join(@base_dir, filename))
  end

  def delete(filename)
    path = File.join(@base_dir, filename)
    File.delete(path) if File.exist?(path)
    puts "  Deleted: #{path}"
  end
end

manager = FileManager.new

# Create test files
puts "File operations:"
manager.write("test1.txt", "Hello World\n")
manager.write("test2.txt", "Line 1\nLine 2\n")
manager.append("test1.txt", "Appended\n")

puts "\nRead files:"
puts "  test1.txt: #{manager.read("test1.txt").inspect}"
puts "  test2.txt: #{manager.read("test2.txt").inspect}"

puts "\nList files:"
manager.list("*.txt").each { |f| puts "  #{f}" }

puts "\nCheck exists:"
puts "  test1.txt: #{manager.exists?("test1.txt")}"
puts "  nonexistent.txt: #{manager.exists?("nonexistent.txt")}"

# Directory operations
puts "\nDirectory operations:"
Dir.mkdir("test_dir") unless Dir.exist?("test_dir")
puts "  Created test_dir"

Dir.chdir("test_dir") do
  File.write("nested.txt", "Nested file")
  puts "  Created nested.txt in test_dir"
end

puts "  Dir entries: #{Dir.entries("test_dir").inspect}"

# Tempfile
puts "\nTempfile:"
require 'tempfile'
temp = Tempfile.new("example")
temp.write("Temp content")
temp.rewind
puts "  Temp content: #{temp.read}"
temp.close
temp.unlink
puts "  Temp file cleaned up"

# Binary IO
puts "\nBinary IO:"
binary_data = "\x00\x01\x02\x03\xFF\xFE"
File.binwrite("binary.bin", binary_data)
read_data = File.binread("binary.bin")
puts "  Binary size: #{read_data.bytesize}"
puts "  Binary bytes: #{read_data.bytes.inspect}"
File.delete("binary.bin")

# Error handling
puts "\nError handling:"
begin
  manager.read("nonexistent.txt")
rescue => e
  puts "  Error: #{e.message}"
end

# Cleanup
manager.delete("test1.txt")
manager.delete("test2.txt")
File.delete("test_dir/nested.txt") if File.exist?("test_dir/nested.txt")
Dir.rmdir("test_dir") if Dir.exist?("test_dir")

puts "\nPROJECT-COMPLETE"
