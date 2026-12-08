# جلسه ۹۴ — کد دمو: CLI with optparse
puts "=== CLI Tool Demo ==="

require 'optparse'
require 'fileutils'
require 'json'
require 'tmpdir'

# ANSI colors
module Colors
  RED = "\e[31m"
  GREEN = "\e[32m"
  YELLOW = "\e[33m"
  BLUE = "\e[34m"
  BOLD = "\e[1m"
  RESET = "\e[0m"

  def self.red(t) = "#{RED}#{t}#{RESET}"
  def self.green(t) = "#{GREEN}#{t}#{RESET}"
  def self.yellow(t) = "#{YELLOW}#{t}#{RESET}"
  def self.blue(t) = "#{BLUE}#{t}#{RESET}"
  def self.bold(t) = "#{BOLD}#{t}#{RESET}"
end

# Simple CLI parser
class DemoCLI
  def self.parse(args)
    options = { verbose: false, dry_run: false, format: "text" }

    OptionParser.new do |opts|
      opts.banner = "Usage: demo [options]"
      opts.separator ""
      opts.on("-v", "--verbose", "Verbose output") { options[:verbose] = true }
      opts.on("-n", "--dry-run", "Show what would be done") { options[:dry_run] = true }
      opts.on("-f", "--format FORMAT", ["text", "json"], "Output format") { |f| options[:format] = f }
      opts.on("-o", "--output FILE", "Write output to file") { |f| options[:output] = f }
      opts.on_tail("-h", "--help", "Show this help") { puts opts; exit 0 }
    end.parse!(args)

    options
  end
end

puts "--- Parsing args ---"
args = ["--verbose", "--format", "json", "--dry-run", "input.txt"]
options = DemoCLI.parse(args)
puts "Options: #{options.inspect}"
puts "Remaining args: #{ARGV.inspect}"

# File organizer simulation
class FileOrganizer
  EXTENSION_MAP = {
    ".rb" => "ruby", ".py" => "python", ".js" => "javascript",
    ".ts" => "typescript", ".md" => "docs", ".txt" => "text",
    ".jpg" => "images", ".png" => "images", ".gif" => "images",
    ".mp3" => "audio", ".mp4" => "video", ".zip" => "archives"
  }.freeze

  def self.organize(directory, dry_run: false)
    files = Dir.glob(File.join(directory, "*")).select { |f| File.file?(f) }
    moves = []

    files.each do |file|
      ext = File.extname(file).downcase
      category = EXTENSION_MAP[ext] || "other"
      dest_dir = File.join(directory, category)
      dest = File.join(dest_dir, File.basename(file))

      moves << { from: file, to: dest, category: category }

      unless dry_run
        FileUtils.mkdir_p(dest_dir)
        FileUtils.mv(file, dest)
      end
    end

    moves
  end

  def self.report(moves, format: "text")
    case format
    when "json"
      puts JSON.pretty_generate(moves.map { |m| { from: m[:from], to: m[:to], category: m[:category] } })
    else
      moves.each do |m|
        puts "#{Colors.blue(m[:category].ljust(12))} #{File.basename(m[:from])} → #{m[:to]}"
      end
      puts "\nTotal: #{moves.length} files"
    end
  end
end

puts "\n--- File organization demo ---"
Dir.mktmpdir do |dir|
  # Create test files
  %w[script.rb app.py style.css readme.md photo.jpg song.mp3].each do |name|
    File.write(File.join(dir, name), "content")
  end

  puts "Before: #{Dir.glob(File.join(dir, '*')).map { |f| File.basename(f) }.inspect}"

  moves = FileOrganizer.organize(dir, dry_run: true)
  puts "\nDry run moves:"
  FileOrganizer.report(moves, format: "text")

  # Actually organize
  FileOrganizer.organize(dir, dry_run: false)
  puts "\nAfter:"
  Dir.glob(File.join(dir, "**", "*")).select { |f| File.file?(f) }.each do |f|
    puts "  #{f.sub(dir, '')}"
  end
end

puts "\n--- Error handling ---"
begin
  raise "File not found"
rescue => e
  puts Colors.red("Error: #{e.message}")
end

puts "\nCLI DEMO OK"
