# جلسه ۹۷ — کد دمو: Markdown→HTML
require 'cgi'

puts "=== Markdown→HTML Converter ==="

class MarkdownConverter
  def initialize
    @lines = []
    @html = []
    @in_code_block = false
    @in_list = nil
    @list_items = []
  end

  def convert(markdown)
    @lines = markdown.split("\n")
    @html = []
    @in_code_block = false
    @in_list = nil
    @list_items = []

    @lines.each { |line| process_line(line) }
    flush_list
    @html.join("\n")
  end

  private

  def process_line(line)
    if @in_code_block
      if line.start_with?("```")
        @html << "</code></pre>"
        @in_code_block = false
      else
        @html << CGI.escapeHTML(line)
      end
      return
    end

    if line.start_with?("```")
      handle_code_block(line)
    elsif line.match?(/^[#]{1,6}\s/)
      flush_list
      handle_header(line)
    elsif line.match?(/^[-*]\s/)
      handle_list_item(line, :ul)
    elsif line.match?(/^\d+\.\s/)
      handle_list_item(line, :ol)
    elsif line.strip.empty?
      flush_list
      # skip empty lines
    else
      flush_list
      handle_paragraph(line)
    end
  end

  def handle_code_block(line)
    flush_list
    @html << "<pre><code>"
    @in_code_block = true
  end

  def handle_header(line)
    level = line.match(/^([#]{1,6})/)[1].length
    text = line.sub(/^[#]{1,6}\s*/, "")
    @html << "<h#{level}>#{inline_format(text)}</h#{level}>"
  end

  def handle_list_item(line, type)
    if @in_list != type
      flush_list
      @in_list = type
      @list_items = []
    end

    content = line.sub(/^[-*]\s*/, "").sub(/^\d+\.\s*/, "")
    @list_items << "<li>#{inline_format(content)}</li>"
  end

  def flush_list
    return unless @in_list

    tag = @in_list == :ul ? "ul" : "ol"
    @html << "<#{tag}>"
    @html.concat(@list_items)
    @html << "</#{tag}>"
    @in_list = nil
    @list_items = []
  end

  def handle_paragraph(line)
    @html << "<p>#{inline_format(line)}</p>"
  end

  def inline_format(text)
    # Escape HTML first
    text = CGI.escapeHTML(text)

    # Code blocks (backticks) — must be first
    text = text.gsub(/`([^`]+)`/, '<code>\1</code>')

    # Bold
    text = text.gsub(/\*\*([^*]+)\*\*/, '<strong>\1</strong>')

    # Italic
    text = text.gsub(/\*([^*]+)\*/, '<em>\1</em>')

    # Links
    text = text.gsub(/\[([^\]]+)\]\(([^)]+)\)/, '<a href="\2">\1</a>')

    text
  end
end

# Demo
sample_md = <<~'MARKDOWN'
# Welcome to Markdown

This is a **bold** text and this is *italic* text.

Here is some `inline code` and a [link to Google](https://google.com).

## Features

- First item
- Second item with **bold**
- Third item

1. Ordered item
2. Another ordered item

```ruby
def hello
  puts "Hello, World!"
end
```

This is a paragraph with <script>alert('xss')</script> that should be escaped.
MARKDOWN

puts "--- Input Markdown ---"
puts sample_md
puts "\n--- Output HTML ---"
puts MarkdownConverter.new.convert(sample_md)

# Additional tests
puts "\n=== Additional Tests ==="
tests = {
  "# H1" => "<h1>H1</h1>",
  "## H2" => "<h2>H2</h2>",
  "### H3" => "<h3>H3</h3>",
  "**bold**" => "<p><strong>bold</strong></p>",
  "*italic*" => "<p><em>italic</em></p>",
  "`code`" => "<p><code>code</code></p>",
  "[text](url)" => '<p><a href="url">text</a></p>',
  "- item" => "<ul>\n<li>item</li>\n</ul>",
  "1. item" => "<ol>\n<li>item</li>\n</ol>",
  "<script>" => "<p>&lt;script&gt;</p>"
}

tests.each do |md, expected|
  result = MarkdownConverter.new.convert(md)
  status = result == expected ? "✓" : "✗"
  puts "#{status} #{md.inspect}"
  unless result == expected
    puts "  Expected: #{expected.inspect}"
    puts "  Got:      #{result.inspect}"
  end
end

puts "\nMARKDOWN CONVERTER OK"
