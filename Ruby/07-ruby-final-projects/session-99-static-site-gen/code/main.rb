# جلسه ۹۹ — کد دمو: Static Site Generator
require 'erb'
require 'cgi'
require 'fileutils'
require 'time'
require 'tmpdir'

puts "=== Static Site Generator ==="

# Simple Markdown converter (reuse from session 97)
class MiniMarkdown
  def convert(md)
    html = []
    in_code = false
    in_list = nil
    list_items = []

    md.split("\n").each do |line|
      if line.start_with?("```")
        if in_code
          html << "</code></pre>"
          in_code = false
        else
          html << "<pre><code>"
          in_code = true
        end
        next
      end

      if in_code
        html << CGI.escapeHTML(line)
        next
      end

      if line.match?(/^[#]{1,6}\s/)
        level = line.match(/^([#]{1,6})/)[1].length
        text = line.sub(/^[#]{1,6}\s*/, "")
        html << "<h#{level}>#{inline(text)}</h#{level}>"
      elsif line.match?(/^[-*]\s/)
        if in_list != :ul
          flush_list(html, in_list, list_items) if in_list
          in_list = :ul
          list_items = []
        end
        list_items << "<li>#{inline(line.sub(/^[-*]\s*/, ''))}</li>"
      elsif line.strip.empty?
        flush_list(html, in_list, list_items) if in_list
        in_list = nil
      else
        flush_list(html, in_list, list_items) if in_list
        in_list = nil
        html << "<p>#{inline(line)}</p>"
      end
    end

    flush_list(html, in_list, list_items) if in_list
    html.join("\n")
  end

  private

  def inline(text)
    text = CGI.escapeHTML(text)
    text.gsub(/`([^`]+)`/, '<code>\1</code>')
        .gsub(/\*\*([^*]+)\*\*/, '<strong>\1</strong>')
        .gsub(/\*([^*]+)\*/, '<em>\1</em>')
        .gsub(/\[([^\]]+)\]\(([^)]+)\)/, '<a href="\2">\1</a>')
  end

  def flush_list(html, type, items)
    return unless type
    tag = type == :ul ? "ul" : "ol"
    html << "<#{tag}>"
    html.concat(items)
    html << "</#{tag}>"
  end
end

# Template renderer
class TemplateRenderer
  def initialize(layout_path)
    @layout = File.read(layout_path)
  end

  def render(content, title: "Page", extra_head: "")
    ERB.new(@layout).result(binding)
  end
end

# Site generator
class SiteGenerator
  attr_reader :source_dir, :output_dir, :pages

  def initialize(source_dir, output_dir, layout_path)
    @source_dir = source_dir
    @output_dir = output_dir
    @layout_path = layout_path
    @markdown = MiniMarkdown.new
    @pages = []
    @renderer = nil
  end

  def generate
    FileUtils.mkdir_p(@output_dir)
    @renderer = TemplateRenderer.new(@layout_path)

    # Find all markdown files
    md_files = Dir.glob(File.join(@source_dir, "**", "*.md"))
                 .reject { |f| f.include?("/layouts/") }

    md_files.each do |file|
      process_file(file)
    end

    generate_index
    generate_404
  end

  private

  def process_file(file)
    relative = file.sub(@source_dir + "/", "")
    content = File.read(file)

    # Extract front matter (simple --- delimited)
    title = File.basename(file, ".md").split("-").map(&:capitalize).join(" ")
    if content.start_with?("---\n")
      parts = content.split("---\n", 3)
      if parts.length >= 3
        front_matter = parts[1]
        content = parts[2]
        title = front_matter[/title:\s*(.+)/, 1]&.strip || title
      end
    end

    # Convert markdown to HTML
    html_content = @markdown.convert(content)

    # Determine output path
    rel_no_ext = relative.sub(/\.md$/, "")

    # index.md becomes the home page content
    if rel_no_ext == "index"
      @home_content = @renderer.render(html_content, title: title)
      @pages << { title: title, path: "index.html", source: relative }
      puts "  Generated: index.html (home)"
      return
    end

    output_path = File.join(@output_dir, "#{rel_no_ext}.html")
    FileUtils.mkdir_p(File.dirname(output_path))

    # Render with layout
    page_html = @renderer.render(html_content, title: title)
    File.write(output_path, page_html)

    @pages << {
      title: title,
      path: "#{rel_no_ext}.html",
      source: relative
    }

    puts "  Generated: #{rel_no_ext}.html"
  end

  def generate_index
    index_path = File.join(@output_dir, "index.html")

    # Use custom home content if index.md existed, otherwise generate index
    if @home_content
      File.write(index_path, @home_content)
      puts "  Generated: index.html (home)"
      return
    end

    # Sort pages by title
    sorted = @pages.sort_by { |p| p[:title] }

    content = "<h1>Site Index</h1>\n<ul>\n"
    sorted.each do |page|
      content += "  <li><a href=\"#{page[:path]}\">#{page[:title]}</a></li>\n"
    end
    content += "</ul>\n"

    html = @renderer.render(content, title: "Home")
    File.write(index_path, html)
    puts "  Generated: index.html"
  end

  def generate_404
    content = "<h1>404 — Page Not Found</h1>\n<p>The page you requested doesn't exist.</p>\n<p><a href=\"index.html\">Back to home</a></p>"
    html = @renderer.render(content, title: "404")
    File.write(File.join(@output_dir, "404.html"), html)
    puts "  Generated: 404.html"
  end
end

# Demo
Dir.mktmpdir do |dir|
  source = File.join(dir, "source")
  output = File.join(dir, "output")
  FileUtils.mkdir_p(File.join(source, "posts"))

  # Create layout
  layout_dir = File.join(source, "layouts")
  FileUtils.mkdir_p(layout_dir)
  File.write(File.join(layout_dir, "default.html.erb"), <<~'ERB')
    <!DOCTYPE html>
    <html>
    <head>
      <title><%= title %></title>
      <style>
        body { font-family: system-ui; max-width: 800px; margin: 2rem auto; padding: 0 1rem; }
        nav { margin-bottom: 2rem; }
        a { color: #0066cc; }
      </style>
    </head>
    <body>
      <nav><a href="index.html">← Home</a></nav>
      <%= content %>
    </nav>
    </body>
    </html>
  ERB

  # Create content
  File.write(File.join(source, "index.md"), <<~'MD')
    ---
    title: Welcome
    ---
    # Welcome to My Site

    This is the **home page**.

    - Item one
    - Item two
  MD

  File.write(File.join(source, "posts", "first-post.md"), <<~'MD')
    ---
    title: First Post
    ---
    # First Post

    This is my first blog post with `code` and [links](https://example.com).

    ## Section

    More content here.
  MD

  File.write(File.join(source, "posts", "second-post.md"), <<~'MD')
    ---
    title: Second Post
    ---
    # Second Post

    Another post with **bold** and *italic* text.

    ```ruby
    puts "Hello from code block"
    ```
  MD

  File.write(File.join(source, "about.md"), <<~'MD')
    ---
    title: About
    ---
    # About Us

    We are a small team.
  MD

  puts "\n--- Generating site ---"
  generator = SiteGenerator.new(source, output, File.join(layout_dir, "default.html.erb"))
  generator.generate

  puts "\n--- Generated files ---"
  Dir.glob(File.join(output, "**", "*")).select { |f| File.file?(f) }.sort.each do |f|
    puts "  #{f.sub(output, '')} (#{File.size(f)} bytes)"
  end

  puts "\n--- Index preview ---"
  puts File.read(File.join(output, "index.html"))[0..500]
end

puts "\nSITE GENERATOR OK"
