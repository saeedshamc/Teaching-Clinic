# پاسخ پروژه جلسه ۹۹ — Static Site Generator
require 'erb'
require 'cgi'
require 'fileutils'
require 'yaml'
require 'time'
require 'tmpdir'

puts "=== Static Site Generator Project ==="

# ─── Markdown Converter ───
class MarkdownConverter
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
        flush_list(html, in_list, list_items) if in_list
        in_list = nil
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
      elsif line.match?(/^\d+\.\s/)
        if in_list != :ol
          flush_list(html, in_list, list_items) if in_list
          in_list = :ol
          list_items = []
        end
        list_items << "<li>#{inline(line.sub(/^\d+\.\s*/, ''))}</li>"
      elsif line.start_with?("> ")
        flush_list(html, in_list, list_items) if in_list
        in_list = nil
        html << "<blockquote>#{inline(line.sub(/^>\s*/, ''))}</blockquote>"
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

# ─── Front Matter Parser ───
class FrontMatterParser
  def parse(content)
    if content.start_with?("---\n")
      parts = content.split("---\n", 3)
      if parts.length >= 3
        meta = YAML.safe_load(parts[1], permitted_classes: [Date, Symbol], aliases: true) || {}
        return [meta, parts[2]]
      end
    end
    [{}, content]
  end
end

# ─── Template Renderer ───
class TemplateRenderer
  def initialize(layout_path)
    @layout = File.read(layout_path)
  end

  def render(content, title: "Page", date: nil, tags: [])
    erb = ERB.new(@layout)
    erb.result(binding)
  end
end

# ─── Site Generator ───
class SiteGenerator
  attr_reader :pages

  def initialize(source_dir, output_dir, layout_path)
    @source_dir = source_dir
    @output_dir = output_dir
    @layout_path = layout_path
    @markdown = MarkdownConverter.new
    @front_matter = FrontMatterParser.new
    @pages = []
  end

  def generate
    FileUtils.mkdir_p(@output_dir)
    renderer = TemplateRenderer.new(@layout_path)

    md_files = Dir.glob(File.join(@source_dir, "**", "*.md"))
                 .reject { |f| f.include?("/layouts/") }

    md_files.each do |file|
      process_file(file, renderer)
    end

    generate_index(renderer)
    generate_404(renderer)
    generate_rss
  end

  private

  def process_file(file, renderer)
    relative = file.sub(@source_dir + "/", "")
    raw_content = File.read(file)
    meta, content = @front_matter.parse(raw_content)

    title = meta["title"] || File.basename(file, ".md").split("-").map(&:capitalize).join(" ")
    date = meta["date"]
    tags = meta["tags"] || []

    html_content = @markdown.convert(content)

    rel_no_ext = relative.sub(/\.md$/, "")

    # index.md becomes the home page content
    if rel_no_ext == "index"
      @home_content = renderer.render(html_content, title: title, date: date, tags: tags)
      @pages << {
        title: title,
        path: "index.html",
        source: relative,
        date: date,
        tags: tags
      }
      puts "  Generated: index.html (home)"
      return
    end

    output_path = File.join(@output_dir, "#{rel_no_ext}.html")
    FileUtils.mkdir_p(File.dirname(output_path))

    page_html = renderer.render(html_content, title: title, date: date, tags: tags)
    File.write(output_path, page_html)

    @pages << {
      title: title,
      path: "#{rel_no_ext}.html",
      source: relative,
      date: date,
      tags: tags
    }

    puts "  Generated: #{rel_no_ext}.html"
  end

  def generate_index(renderer)
    index_path = File.join(@output_dir, "index.html")

    # Use custom home content if index.md existed
    if @home_content
      File.write(index_path, @home_content)
      puts "  Generated: index.html (home)"
      return
    end

    sorted = @pages.sort_by { |p| p[:title] }

    content = "<h1>Site Index</h1>\n<ul>\n"
    sorted.each do |page|
      content += "  <li><a href=\"#{page[:path]}\">#{page[:title]}</a></li>\n"
    end
    content += "</ul>\n"

    html = renderer.render(content, title: "Home")
    File.write(index_path, html)
    puts "  Generated: index.html"
  end

  def generate_404(renderer)
    content = "<h1>404 — Page Not Found</h1>\n<p>The page you requested doesn't exist.</p>"
    html = renderer.render(content, title: "404")
    File.write(File.join(@output_dir, "404.html"), html)
    puts "  Generated: 404.html"
  end

  def generate_rss
    rss = <<~XML
      <?xml version="1.0" encoding="UTF-8"?>
      <rss version="2.0">
        <channel>
          <title>My Site</title>
          <link>#{@output_dir}</link>
          <description>Static site generated by Ruby</description>
          #{@pages.map do |p|
            "  <item><title>#{p[:title]}</title><link>#{p[:path]}</link></item>"
          end.join("\n")}
        </channel>
      </rss>
    XML
    File.write(File.join(@output_dir, "rss.xml"), rss)
    puts "  Generated: rss.xml"
  end
end

# ─── Demo ───
puts "\n--- Creating test site ---"

Dir.mktmpdir do |dir|
  source = File.join(dir, "source")
  output = File.join(dir, "output")
  layout_dir = File.join(source, "layouts")
  FileUtils.mkdir_p(layout_dir)
  FileUtils.mkdir_p(File.join(source, "posts"))

  # Layout
  File.write(File.join(layout_dir, "default.html.erb"), <<~'ERB')
    <!DOCTYPE html>
    <html>
    <head>
      <title><%= title %></title>
      <% if defined?(date) && date %><meta name="date" content="<%= date %>"><% end %>
      <style>
        body { font-family: system-ui; max-width: 800px; margin: 2rem auto; padding: 0 1rem; }
        nav { margin-bottom: 2rem; }
        a { color: #0066cc; }
        .tags { margin-top: 1rem; }
        .tag { display: inline-block; background: #eee; padding: 0.2rem 0.5rem; margin: 0.2rem; border-radius: 4px; font-size: 0.8rem; }
      </style>
    </head>
    <body>
      <nav><a href="index.html">← Home</a></nav>
      <% if defined?(tags) && tags.any? %>
        <div class="tags">
          <% tags.each do |tag| %><span class="tag"><%= tag %></span><% end %>
        </div>
      <% end %>
      <%= content %>
    </body>
    </html>
  ERB

  # Content
  File.write(File.join(source, "index.md"), <<~'MD')
    ---
    title: Welcome
    date: 2026-01-01
    tags: [home, intro]
    ---
    # Welcome to My Site

    This is the **home page**.

    - Item one
    - Item two
  MD

  File.write(File.join(source, "posts", "first-post.md"), <<~'MD')
    ---
    title: First Post
    date: 2026-01-15
    tags: [ruby, tutorial]
    ---
    # First Post

    This is my first blog post with `code` and [links](https://example.com).

    ## Section

    More content here.
  MD

  File.write(File.join(source, "posts", "second-post.md"), <<~'MD')
    ---
    title: Second Post
    date: 2026-02-01
    tags: [ruby, advanced]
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
    date: 2026-01-20
    tags: [info]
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

  puts "\n--- Index content ---"
  puts File.read(File.join(output, "index.html"))
end

puts "\nPROJECT-COMPLETE"
