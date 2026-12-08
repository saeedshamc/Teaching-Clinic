# جلسه ۱۰۲ — کد دمو: Ruby Gem Structure
require 'fileutils'
require 'tmpdir'

puts "=== Ruby Gem Structure Demo ==="

Dir.mktmpdir do |dir|
  gem_dir = File.join(dir, "mygem")
  FileUtils.mkdir_p(File.join(gem_dir, "lib", "mygem"))
  FileUtils.mkdir_p(File.join(gem_dir, "exe"))
  FileUtils.mkdir_p(File.join(gem_dir, "test"))

  puts "\n--- Creating gem structure ---"
  puts "mygem/"
  puts "├── mygem.gemspec"
  puts "├── lib/"
  puts "│   ├── mygem.rb"
  puts "│   └── mygem/"
  puts "│       ├── version.rb"
  puts "│       └── greeter.rb"
  puts "├── exe/"
  puts "│   └── mygem"
  puts "└── test/"
  puts "    └── test_mygem.rb"

  # gemspec
  File.write(File.join(gem_dir, "mygem.gemspec"), <<~'GEMSPEC')
    Gem::Specification.new do |spec|
      spec.name          = "mygem"
      spec.version       = "0.1.0"
      spec.authors       = ["Demo Author"]
      spec.email         = ["demo@example.com"]
      spec.summary       = "A demo Ruby gem"
      spec.description   = "This is a demo gem for learning purposes"
      spec.homepage      = "https://example.com/mygem"
      spec.license       = "MIT"

      spec.files         = Dir["lib/**/*.rb", "exe/*"]
      spec.bindir        = "exe"
      spec.executables   = ["mygem"]
      spec.require_paths = ["lib"]

      spec.required_ruby_version = ">= 2.7.0"
    end
  GEMSPEC

  # lib/mygem.rb
  File.write(File.join(gem_dir, "lib", "mygem.rb"), <<~'RUBY')
    require_relative "mygem/version"
    require_relative "mygem/greeter"

    module MyGem
      class Error < StandardError; end

      def self.greet(name)
        Greeter.new(name).greet
      end
    end
  RUBY

  # lib/mygem/version.rb
  File.write(File.join(gem_dir, "lib", "mygem", "version.rb"), <<~'RUBY')
    module MyGem
      VERSION = "0.1.0"
    end
  RUBY

  # lib/mygem/greeter.rb
  File.write(File.join(gem_dir, "lib", "mygem", "greeter.rb"), <<~'RUBY')
    module MyGem
      class Greeter
        def initialize(name)
          @name = name
        end

        def greet
          "Hello, #{@name}! Welcome to MyGem v#{VERSION}"
        end

        def farewell
          "Goodbye, #{@name}!"
        end
      end
    end
  RUBY

  # exe/mygem
  File.write(File.join(gem_dir, "exe", "mygem"), <<~'RUBY')
    #!/usr/bin/env ruby
    require "mygem"

    if ARGV.empty?
      puts "Usage: mygem <name>"
      puts "       mygem --version"
      exit 1
    end

    if ARGV[0] == "--version" || ARGV[0] == "-v"
      puts "mygem #{MyGem::VERSION}"
    else
      puts MyGem.greet(ARGV[0])
    end
  RUBY

  # test/test_mygem.rb
  File.write(File.join(gem_dir, "test", "test_mygem.rb"), <<~'RUBY')
    require "minitest/autorun"
    require "mygem"

    class TestMyGem < Minitest::Test
      def test_greet
        assert_equal "Hello, World! Welcome to MyGem v0.1.0", MyGem.greet("World")
      end

      def test_farewell
        greeter = MyGem::Greeter.new("Ali")
        assert_equal "Goodbye, Ali!", greeter.farewell
      end

      def test_version
        assert_equal "0.1.0", MyGem::VERSION
      end
    end
  RUBY

  puts "\n--- Building gem ---"
  gem_file = nil
  Dir.chdir(gem_dir) do
    system("C:/Ruby34-x64/bin/ruby.exe C:/Ruby34-x64/bin/gem build mygem.gemspec")
    gem_file = Dir["*.gem"].first
  end

  if gem_file
    puts "\nBuilt: #{gem_file}"
    puts "Size: #{File.size(File.join(gem_dir, gem_file))} bytes"

    puts "\n--- Installing gem ---"
    system("C:/Ruby34-x64/bin/ruby.exe C:/Ruby34-x64/bin/gem install #{File.join(gem_dir, gem_file)} --local --no-document")

    puts "\n--- Testing installed gem ---"
    system("C:/Ruby34-x64/bin/ruby.exe -e 'require \"mygem\"; puts MyGem.greet(\"Installed\")'")
    system("C:/Ruby34-x64/bin/ruby.exe -e 'require \"mygem\"; puts MyGem::VERSION'")

    puts "\n--- Running tests ---"
    system("C:/Ruby34-x64/bin/ruby.exe -I#{File.join(gem_dir, 'lib')} #{File.join(gem_dir, 'test', 'test_mygem.rb')}")
  end
end

puts "\nGEM STRUCTURE OK"
