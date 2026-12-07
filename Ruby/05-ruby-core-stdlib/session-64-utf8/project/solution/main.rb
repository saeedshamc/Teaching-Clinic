# پروژهٔ جلسه ۶۴ — i18n Text Processor Solution
puts "=== i18n Text Processor ==="

class TextProcessor
  RTL_RANGES = [
    (0x0590..0x05FF),  # Hebrew
    (0x0600..0x06FF),  # Arabic
    (0x0750..0x077F),  # Arabic Supplement
    (0x08A0..0x08FF),  # Arabic Extended-A
    (0xFB50..0xFDFF),  # Arabic Presentation Forms-A
    (0xFE70..0xFEFF)   # Arabic Presentation Forms-B
  ].freeze

  def self.rtl?(text)
    text.each_char do |char|
      code = char.ord
      return true if RTL_RANGES.any? { |range| range.cover?(code) }
    end
    false
  end

  def self.ltr?(text)
    !rtl?(text)
  end

  def self.normalize(text, form = :nfc)
    text.unicode_normalize(form)
  end

  def self.truncate(text, length, omission = "...")
    return text if text.length <= length

    # Handle RTL text properly
    if rtl?(text)
      # For RTL, truncate from the beginning visually
      text[-(length - omission.length)..-1] + omission
    else
      text[0, length - omission.length] + omission
    end
  end

  def self.word_wrap(text, width)
    words = text.split(/\s+/)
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

  def self.char_count(text)
    text.length
  end

  def self.word_count(text)
    text.split(/\s+/).reject(&:empty?).length
  end

  def self.byte_count(text)
    text.bytesize
  end

  def self.grapheme_count(text)
    text.grapheme_clusters.length
  end

  def self.detect_encoding(text)
    text.encoding
  end

  def self.convert_encoding(text, from, to)
    text.encode(to, from)
  end

  def self.fix_mojibake(text)
    # Try to fix common mojibake patterns
    text.encode("UTF-8", invalid: :replace, undef: :replace)
  end
end

# Sample texts
texts = [
  { lang: "English", text: "Hello World! This is a test." },
  { lang: "Persian", text: "سلام دنیا! این یک تست است." },
  { lang: "Arabic", text: "مرحبا بالعالم! هذا اختبار." },
  { lang: "Mixed", text: "Hello سلام World دنیا" },
  { lang: "Emoji", text: "Hello 👋 World 🌍" }
]

puts "Text Analysis:"
texts.each do |item|
  text = item[:text]
  puts "\n#{item[:lang]}:"
  puts "  Text: #{text}"
  puts "  RTL?: #{TextProcessor.rtl?(text)}"
  puts "  LTR?: #{TextProcessor.ltr?(text)}"
  puts "  Chars: #{TextProcessor.char_count(text)}"
  puts "  Words: #{TextProcessor.word_count(text)}"
  puts "  Bytes: #{TextProcessor.byte_count(text)}"
  puts "  Graphemes: #{TextProcessor.grapheme_count(text)}"
  puts "  Encoding: #{TextProcessor.detect_encoding(text)}"
end

# Normalization test
puts "\nNormalization:"
str1 = "café"
str2 = "cafe\u0301"
puts "Original equal: #{str1 == str2}"
puts "Normalized equal: #{TextProcessor.normalize(str1) == TextProcessor.normalize(str2)}"
puts "str1 normalized: #{TextProcessor.normalize(str1)}"
puts "str2 normalized: #{TextProcessor.normalize(str2)}"

# Truncation
puts "\nTruncation:"
long_text = "This is a very long text that needs to be truncated for display purposes."
puts "Original: #{long_text}"
puts "Truncated (50): #{TextProcessor.truncate(long_text, 50)}"
puts "Truncated (50, ellipsis): #{TextProcessor.truncate(long_text, 50, "…")}"

persian_text = "این یک متن فارسی طولانی است که نیاز به کوتاه شدن دارد برای نمایش"
puts "Persian truncated (30): #{TextProcessor.truncate(persian_text, 30)}"

# Word wrapping
puts "\nWord Wrapping:"
english_text = "This is a test of word wrapping functionality for English text with multiple words."
puts "English wrapped (30):"
TextProcessor.word_wrap(english_text, 30).each { |line| puts "  #{line}" }

persian_wrap = "این یک تست از عملکرد word wrap برای متن فارسی با کلمات متعدد است"
puts "Persian wrapped (25):"
TextProcessor.word_wrap(persian_wrap, 25).each { |line| puts "  #{line}" }

# Encoding conversion
puts "\nEncoding Conversion:"
original = "café"
iso = original.encode("ISO-8859-1")
puts "Original: #{original} (#{original.encoding})"
puts "ISO-8859-1: #{iso} (#{iso.encoding})"
puts "Back to UTF-8: #{iso.encode("UTF-8")} (#{iso.encode("UTF-8").encoding})"

# Mojibake fix
puts "\nMojibake Fix:"
# UTF-8 bytes misread as Latin-1 then saved as UTF-8 -> "cafÃ©"
mojibake = "café".encode("UTF-8").force_encoding("ISO-8859-1").encode("UTF-8")
puts "Mojibake: #{mojibake}"
fixed = mojibake.encode("ISO-8859-1").force_encoding("UTF-8")
puts "Fixed: #{fixed}"

# Grapheme clusters
puts "\nGrapheme Clusters:"
emoji_text = "👨‍👩‍👧‍👦 family 👨‍👩‍👧‍👦"
puts "Text: #{emoji_text}"
puts "Length: #{emoji_text.length}"
puts "Graphemes: #{emoji_text.grapheme_clusters.length}"
puts "Clusters: #{emoji_text.grapheme_clusters.inspect}"

puts "\nPROJECT-COMPLETE"
