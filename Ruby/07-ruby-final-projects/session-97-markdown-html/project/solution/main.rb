# پاسخ پروژه جلسه ۹۷ — Markdown→HTML Converter
require 'cgi'

puts "=== Markdown→HTML Converter Project ==="

# ─── Tokenizer ───
class Tokenizer
  def tokenize(markdown)
    lines = markdown.split("\n")
    tokens = []
    in_code = false
    code_lines = []

    lines.each do |line|
      if line.start_with?("```")
        if in_code
          tokens << { type: :code_block, content: code_lines.join("\n") }
          code_lines = []
          in_code = false
        else
          in_code = true
        end
      elsif in_code
        code_lines << line
      elsif line.match?(/^[#]{1,6}\s/)
        level = line.match(/^([#]{1,6})/)[1].length
        tokens << { type: :header, level: level, text: line.sub(/^[#]{1,6}\s*/, "") }
      elsif line.match?(/^[-*]\s/)
        tokens << { type: :list_item, ordered: false, text: line.sub(/^[-*]\s*/, "") }
      elsif line.match?(/^\d+\.\s/)
        tokens << { type: :list_item, ordered: true, text: line.sub(/^\d+\.\s*/, "") }
      elsif line.strip.empty?
        tokens << { type: :blank }
      elsif line.start_with?("> ")
        tokens << { type: :blockquote, text: line.sub(/^>\s*/, "") }
      elsif line.strip == "---"
        tokens << { type: :hr }
      else
        tokens << { type: :paragraph, text: line }
      end
    end

    tokens << { type: :code_block, content: code_lines.join("\n") } if in_code
    tokens
  end
end

# ─── Inline Formatter ───
class InlineFormatter
  def format(text)
    text = CGI.escapeHTML(text)
    text = text.gsub(/`([^`]+)`/, '<code>\1</code>')
    text = text.gsub(/\*\*([^*]+)\*\*/, '<strong>\1</strong>')
    text = text.gsub(/\*([^*]+)\*/, '<em>\1</em>')
    text = text.gsub(/\[([^\]]+)\]\(([^)]+)\)/, '<a href="\2">\1</a>')
    text
  end
end

# ─── Renderer ───
class Renderer
  def initialize
    @inline = InlineFormatter.new
    @output = []
    @in_list = nil
    @list_items = []
  end

  def render(tokens)
    @output = []
    @in_list = nil
    @list_items = []

    tokens.each { |token| render_token(token) }
    flush_list
    @output.join("\n")
  end

  private

  def render_token(token)
    case token[:type]
    when :header
      flush_list
      level = token[:level]
      @output << "<h#{level}>#{@inline.format(token[:text])}</h#{level}>"
    when :list_item
      handle_list_item(token)
    when :paragraph
      flush_list
      @output << "<p>#{@inline.format(token[:text])}</p>"
    when :code_block
      flush_list
      @output << "<pre><code>#{CGI.escapeHTML(token[:content])}</code></pre>"
    when :blockquote
      flush_list
      @output << "<blockquote>#{@inline.format(token[:text])}</blockquote>"
    when :hr
      flush_list
      @output << "<hr>"
    when :blank
      flush_list
    end
  end

  def handle_list_item(token)
    type = token[:ordered] ? :ol : :ul
    if @in_list != type
      flush_list
      @in_list = type
      @list_items = []
    end
    @list_items << "<li>#{@inline.format(token[:text])}</li>"
  end

  def flush_list
    return unless @in_list
    tag = @in_list == :ul ? "ul" : "ol"
    @output << "<#{tag}>"
    @output.concat(@list_items)
    @output << "</#{tag}>"
    @in_list = nil
    @list_items = []
  end
end

# ─── Converter ───
class MarkdownConverter
  def initialize
    @tokenizer = Tokenizer.new
    @renderer = Renderer.new
  end

  def convert(markdown)
    tokens = @tokenizer.tokenize(markdown)
    @renderer.render(tokens)
  end
end

# ─── Demo ───
puts "--- Complex Markdown ---"
complex_md = <<~'MD'
# Project README

This project is **awesome** and *fast*.

## Features

- Feature one
- Feature two with `code`
- Feature three

1. Step one
2. Step two

> This is a blockquote
> with multiple lines

```ruby
class Hello
  def greet
    puts "Hello!"
  end
end
```

---

Visit [our website](https://example.com) for more info.

<script>alert('xss')</script>
MD

puts complex_md
puts "\n--- HTML Output ---"
puts MarkdownConverter.new.convert(complex_md)

# Tests
puts "\n=== Tests ==="
tests = {
  "# Title" => "<h1>Title</h1>",
  "**bold**" => "<p><strong>bold</strong></p>",
  "*italic*" => "<p><em>italic</em></p>",
  "`code`" => "<p><code>code</code></p>",
  "[text](url)" => '<p><a href="url">text</a></p>',
  "- item" => "<ul>\n<li>item</li>\n</ul>",
  "1. item" => "<ol>\n<li>item</li>\n</ol>",
  "> quote" => "<blockquote>quote</blockquote>",
  "---" => "<hr>",
  "```\ncode\n```" => "<pre><code>code</code></pre>"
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

puts "\nPROJECT-COMPLETE"
