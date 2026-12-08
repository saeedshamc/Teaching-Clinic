# پاسخ تمرین‌های جلسه ۹۴

## آسان

### ۱
```ruby
require 'optparse'

options = {}
OptionParser.new do |opts|
  opts.on("-v", "--verbose", "Verbose") { options[:verbose] = true }
  opts.on("-h", "--help", "Help") { puts opts; exit }
end.parse!
```

### ۲
```ruby
module Colors
  RED = "\e[31m"
  GREEN = "\e[32m"
  YELLOW = "\e[33m"
  BOLD = "\e[1m"
  RESET = "\e[0m"

  def self.red(t) = "#{RED}#{t}#{RESET}"
  def self.green(t) = "#{GREEN}#{t}#{RESET}"
  def self.yellow(t) = "#{YELLOW}#{t}#{RESET}"
  def self.bold(t) = "#{BOLD}#{t}#{RESET}"
end
```

## متوسط

### ۳
```ruby
class FileOrganizer
  def self.organize(dir)
    Dir.glob(File.join(dir, "*")).each do |file|
      next unless File.file?(file)
      ext = File.extname(file)
      category = case ext
                 when ".rb", ".py" then "code"
                 when ".md", ".txt" then "docs"
                 when ".jpg", ".png" then "images"
                 else "other"
                 end
      dest_dir = File.join(dir, category)
      FileUtils.mkdir_p(dest_dir)
      FileUtils.mv(file, File.join(dest_dir, File.basename(file)))
    end
  end
end
```

### ۴
```ruby
def organize(dir, dry_run: false)
  files = Dir.glob(File.join(dir, "*")).select { |f| File.file?(f) }
  files.each do |file|
    puts "Would move: #{file}" if dry_run
    # actual move unless dry_run
  end
end
```

## سخت

### ۵
```ruby
# mycli.gemspec
Gem::Specification.new do |spec|
  spec.name = "mycli"
  spec.version = "0.1.0"
  spec.summary = "CLI tool"
  spec.authors = ["You"]
  spec.files = Dir["lib/**/*.rb", "bin/*"]
  spec.bindir = "bin"
  spec.executables = ["mycli"]
  spec.add_dependency "optparse"
end
```

### ۶
```ruby
case ARGV.shift
when "init" then InitCommand.run
when "run" then RunCommand.run
when "status" then StatusCommand.run
else
  puts "Commands: init, run, status"
end
```
