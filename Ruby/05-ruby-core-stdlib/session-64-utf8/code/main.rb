# جلسه ۶۴ — utf8 Demo
puts "=== utf8 ==="

# UTF-8 Basics
puts "\n--- UTF-8 Basics ---"
str = "Hello"
puts "encoding: #{str.encoding}"

str = "سلام دنیا"
puts "string: #{str}"
puts "length: #{str.length}"
puts "bytesize: #{str.bytesize}"

str.each_char do |char|
  print "#{char} "
end
puts

# String encoding و transcoding
puts "\n--- Encoding و Transcoding ---"
str = "hello"
puts "encoding: #{str.encoding}"

str = "hello".dup.force_encoding("ISO-8859-1")
puts "forced: #{str.encoding}"

str = "café".dup.force_encoding("ISO-8859-1")
utf8_str = str.encode("UTF-8")
puts "transcoded: #{utf8_str}"
puts "encoding: #{utf8_str.encoding}"

str = "hello".encode("UTF-16")
puts "utf16: #{str.encoding}"
utf8 = str.encode("UTF-8")
puts "back to utf8: #{utf8}"

# Unicode handling
puts "\n--- Unicode Handling ---"
str1 = "café"
str2 = "cafe\u0301"

puts "str1 == str2: #{str1 == str2}"
puts "normalized equal: #{str1.unicode_normalize(:nfc) == str2.unicode_normalize(:nfc)}"

str = "ß"
puts "ß upcase: #{str.upcase}"
puts "ß downcase: #{str.downcase}"

str = "👨‍👩‍👧‍👦"
puts "emoji length: #{str.length}"
puts "grapheme clusters: #{str.grapheme_clusters.length}"
puts "first codepoint: #{str[0]}"
puts "first grapheme: #{str.grapheme_clusters[0]}"

# Practical i18n patterns
puts "\n--- Practical i18n Patterns ---"

# Truncate by characters
def truncate(str, length, omission = "...")
  return str if str.length <= length
  str[0, length - omission.length] + omission
end

str = "سلام دنیا این یک متن طولانی است"
puts "truncate 20: #{truncate(str, 20)}"
puts "truncate 20 ellipsis: #{truncate(str, 20, "…")}"

# Word wrapping
def word_wrap(str, width)
  words = str.split(/\s+/)
  lines = []
  current_line = ""

  words.each do |word|
    if current_line.empty?
      current_line = word
    elsif current_line.length + 1 + word.length <= width
      current_line += " " + word
    else
      lines << current_line
      current_line = word
    end
  end

  lines << current_line unless current_line.empty?
  lines
end

str = "سلام دنیا این یک متن برای تست word wrap است"
puts "word wrap:"
word_wrap(str, 20).each { |line| puts "  #{line}" }

# String comparison
str1 = "café"
str2 = "cafe"
puts "café == cafe: #{str1 == str2}"
puts "café <=> cafe: #{str1 <=> str2}"
puts "normalized: #{str1.unicode_normalize(:nfc) == str2.unicode_normalize(:nfc)}"

# Common encoding issues
puts "\n--- Common Encoding Issues ---"

# Invalid byte sequence
str = "hello\xFFworld"
begin
  puts str.upcase
rescue ArgumentError => e
  puts "Error: #{e.message}"
end

# Encoding mismatch
str1 = "hello".encode("UTF-8")
str2 = "world".encode("ISO-8859-1")

begin
  puts str1 + str2
rescue Encoding::CompatibilityError => e
  puts "Error: #{e.message}"
end

# Mojibake — UTF-8 bytes misread as Latin-1
str = "café".encode("UTF-8").force_encoding("ISO-8859-1").encode("UTF-8")
puts "mojibake: #{str}"

fixed = str.encode("ISO-8859-1").force_encoding("UTF-8")
puts "fixed: #{fixed}"

# File encoding
puts "\n--- File Encoding ---"
File.write("test_utf8.txt", "سلام دنیا", encoding: "UTF-8")
content = File.read("test_utf8.txt", encoding: "UTF-8")
puts "file content: #{content}"
puts "encoding: #{content.encoding}"
File.delete("test_utf8.txt")

puts "\nSESSION64-OK"
