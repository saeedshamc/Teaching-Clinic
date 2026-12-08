# پاسخ پروژه جلسه ۹۴ — filesort CLI
require 'optparse'
require 'fileutils'
require 'json'
require 'tmpdir'

puts "=== filesort CLI ==="

module Colors
  RED = "\e[31m"
  GREEN = "\e[32m"
  YELLOW = "\e[33m"
  BLUE = "\e[34m"
  CYAN = "\e[36m"
  BOLD = "\e[1m"
  RESET = "\e[0m"

  def self.red(t) = "#{RED}#{t}#{RESET}"
  def self.green(t) = "#{GREEN}#{t}#{RESET}"
  def self.yellow(t) = "#{YELLOW}#{t}#{RESET}"
  def self.blue(t) = "#{BLUE}#{t}#{RESET}"
  def self.cyan(t) = "#{CYAN}#{t}#{RESET}"
  def self.bold(t) = "#{BOLD}#{t}#{RESET}"
end

class FileSort
  EXTENSION_MAP = {
    ".rb" => "ruby", ".py" => "python", ".js" => "javascript",
    ".ts" => "typescript", ".java" => "java", ".go" => "go",
    ".rs" => "rust", ".c" => "c", ".cpp" => "cpp",
    ".md" => "docs", ".txt" => "docs", ".pdf" => "docs",
    ".jpg" => "images", ".jpeg" => "images", ".png" => "images",
    ".gif" => "images", ".svg" => "images", ".webp" => "images",
    ".mp3" => "audio", ".wav" => "audio", ".flac" => "audio",
    ".mp4" => "video", ".avi" => "video", ".mkv" => "video",
    ".zip" => "archives", ".tar" => "archives", ".gz" => "archives",
    ".json" => "data", ".xml" => "data", ".yaml" => "data", ".yml" => "data",
    ".html" => "web", ".css" => "web", ".scss" => "web"
  }.freeze

  def self.parse_args(args)
    options = {
      directory: Dir.pwd,
      dry_run: false,
      verbose: false,
      format: "text",
      recursive: false
    }

    OptionParser.new do |opts|
      opts.banner = "Usage: filesort [directory] [options]"
      opts.separator ""
      opts.on("-d", "--directory DIR", "Directory to sort") { |d| options[:directory] = d }
      opts.on("-n", "--dry-run", "Show what would be done") { options[:dry_run] = true }
      opts.on("-v", "--verbose", "Verbose output") { options[:verbose] = true }
      opts.on("-f", "--format FORMAT", %w[text json], "Output format") { |f| options[:format] = f }
      opts.on("-r", "--recursive", "Sort recursively") { options[:recursive] = true }
      opts.on("-h", "--help", "Show help") { puts opts; exit 0 }
    end.parse!(args)

    # First non-option arg as directory
    options[:directory] = args.first if args.any?
    options
  end

  def self.organize(directory, dry_run: false, verbose: false, recursive: false)
    pattern = recursive ? "**/*" : "*"
    files = Dir.glob(File.join(directory, pattern))
           .select { |f| File.file?(f) }
           .reject { |f| f.include?("/.git/") || f.include?("/node_modules/") }

    moves = []

    files.each do |file|
      ext = File.extname(file).downcase
      category = EXTENSION_MAP[ext] || "other"
      base_dir = File.dirname(file)
      dest_dir = File.join(base_dir, category)
      dest = File.join(dest_dir, File.basename(file))

      next if file == dest

      moves << { from: file, to: dest, category: category, size: File.size(file) }

      unless dry_run
        FileUtils.mkdir_p(dest_dir)
        FileUtils.mv(file, dest)
      end

      puts "  #{Colors.yellow('→')} #{file.sub(directory, '')} → #{dest.sub(directory, '')}" if verbose
    end

    moves
  end

  def self.report(moves, format: "text")
    case format
    when "json"
      puts JSON.pretty_generate({
        total: moves.length,
        categories: moves.group_by { |m| m[:category] }.transform_values(&:length),
        moves: moves.map { |m| { from: m[:from], to: m[:to], category: m[:category], size: m[:size] } }
      })
    else
      moves.group_by { |m| m[:category] }.sort.each do |cat, items|
        puts "\n#{Colors.cyan(cat.upcase)} (#{items.length})"
        items.each do |m|
          puts "  #{File.basename(m[:from]).ljust(20)} → #{m[:to].sub(Dir.pwd, '')}"
        end
      end
      puts "\n#{Colors.bold("Total: #{moves.length} files")}" if moves.any?
    end
  end

  def self.run(args = ARGV)
    options = parse_args(args)

    unless File.directory?(options[:directory])
      puts Colors.red("Error: #{options[:directory]} is not a directory")
      exit 1
    end

    puts Colors.bold("Sorting: #{options[:directory]}")
    puts "Mode: #{options[:dry_run] ? 'DRY RUN' : 'LIVE'}"
    puts "Recursive: #{options[:recursive]}"

    moves = organize(
      options[:directory],
      dry_run: options[:dry_run],
      verbose: options[:verbose],
      recursive: options[:recursive]
    )

    report(moves, format: options[:format])

    if options[:dry_run]
      puts "\n#{Colors.yellow('Dry run complete — no files were moved.')}"
    else
      puts "\n#{Colors.green('Done!')}"
    end

    0
  rescue OptionParser::ParseError => e
    puts Colors.red("Error: #{e.message}")
    exit 1
  end
end

# Demo
Dir.mktmpdir do |dir|
  puts "\n=== Demo with temp directory: #{dir} ==="

  # Create test files
  {
    "script.rb" => "puts 'hi'",
    "app.py" => "print('hi')",
    "style.css" => "body {}",
    "readme.md" => "# README",
    "photo.jpg" => "fake",
    "data.json" => "{}",
    "notes.txt" => "hello"
  }.each { |name, content| File.write(File.join(dir, name), content) }

  puts "\n--- Dry run ---"
  FileSort.run(["--dry-run", "--format", "text", dir])

  puts "\n--- Live run ---"
  FileSort.run(["--verbose", dir])

  puts "\n--- Final structure ---"
  Dir.glob(File.join(dir, "**", "*")).select { |f| File.file?(f) }.sort.each do |f|
    puts "  #{f.sub(dir, '')}"
  end
end

puts "\nPROJECT-COMPLETE"
