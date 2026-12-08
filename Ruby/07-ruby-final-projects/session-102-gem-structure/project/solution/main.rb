# پاسخ پروژه جلسه ۱۰۲ — string_utils Gem
require 'fileutils'
require 'tmpdir'

puts "=== string_utils Gem Project ==="

Dir.mktmpdir do |dir|
  gem_dir = File.join(dir, "string_utils")
  FileUtils.mkdir_p(File.join(gem_dir, "lib", "string_utils"))
  FileUtils.mkdir_p(File.join(gem_dir, "exe"))
  FileUtils.mkdir_p(File.join(gem_dir, "test"))

  # ─── gemspec ───
  File.write(File.join(gem_dir, "string_utils.gemspec"), <<~'GEMSPEC')
    Gem::Specification.new do |spec|
      spec.name          = "string_utils"
      spec.version       = "0.1.0"
      spec.authors       = ["Demo"]
      spec.email         = ["demo@example.com"]
      spec.summary       = "String utilities gem"
      spec.description   = "Useful string manipulation functions"
      spec.homepage      = "https://example.com/string_utils"
      spec.license       = "MIT"

      spec.files         = Dir["lib/**/*.rb", "exe/*"]
      spec.bindir        = "exe"
      spec.executables   = ["string_utils"]
      spec.require_paths = ["lib"]

      spec.required_ruby_version = ">= 2.7.0"
    end
  GEMSPEC

  # ─── lib/string_utils.rb ───
  File.write(File.join(gem_dir, "lib", "string_utils.rb"), <<~'RUBY')
    require_relative "string_utils/version"
    require_relative "string_utils/case_converter"
    require_relative "string_utils/truncator"
    require_relative "string_utils/slugger"

    module StringUtils
      class Error < StandardError; end

      def self.camelize(str)
        CaseConverter.camelize(str)
      end

      def self.snake_case(str)
        CaseConverter.snake_case(str)
      end

      def self.truncate(str, length, omission: "...")
        Truncator.truncate(str, length, omission: omission)
      end

      def self.slugify(str)
        Slugger.slugify(str)
      end
    end
  RUBY

  # ─── version ───
  File.write(File.join(gem_dir, "lib", "string_utils", "version.rb"), <<~'RUBY')
    module StringUtils
      VERSION = "0.1.0"
    end
  RUBY

  # ─── case_converter ───
  File.write(File.join(gem_dir, "lib", "string_utils", "case_converter.rb"), <<~'RUBY')
    module StringUtils
      module CaseConverter
        def self.camelize(str)
          str.split("_").map(&:capitalize).join
        end

        def self.snake_case(str)
          str.gsub(/([A-Z])/, '_\1').downcase.sub(/^_/, "")
        end
      end
    end
  RUBY

  # ─── truncator ───
  File.write(File.join(gem_dir, "lib", "string_utils", "truncator.rb"), <<~'RUBY')
    module StringUtils
      module Truncator
        def self.truncate(str, length, omission: "...")
          return str if str.length <= length
          str[0...(length - omission.length)] + omission
        end
      end
    end
  RUBY

  # ─── slugger ───
  File.write(File.join(gem_dir, "lib", "string_utils", "slugger.rb"), <<~'RUBY')
    module StringUtils
      module Slugger
        def self.slugify(str)
          str.downcase
             .gsub(/[^a-z0-9]+/, "-")
             .gsub(/^-|-$/, "")
        end
      end
    end
  RUBY

  # ─── executable ───
  File.write(File.join(gem_dir, "exe", "string_utils"), <<~'RUBY')
    #!/usr/bin/env ruby
    require "string_utils"
    require "optparse"

    options = {}
    OptionParser.new do |opts|
      opts.banner = "Usage: string_utils [options]"
      opts.on("-c", "--camelize STR", "Camelize string") { |s| options[:camelize] = s }
      opts.on("-s", "--snake STR", "Snake case string") { |s| options[:snake] = s }
      opts.on("-t", "--truncate STR", "Truncate string") { |s| options[:truncate] = s }
      opts.on("-l", "--slugify STR", "Slugify string") { |s| options[:slugify] = s }
      opts.on("-v", "--version", "Show version") { puts StringUtils::VERSION; exit }
    end.parse!

    puts StringUtils.camelize(options[:camelize]) if options[:camelize]
    puts StringUtils.snake_case(options[:snake]) if options[:snake]
    puts StringUtils.truncate(options[:truncate], 20) if options[:truncate]
    puts StringUtils.slugify(options[:slugify]) if options[:slugify]
  RUBY

  # ─── tests ───
  File.write(File.join(gem_dir, "test", "test_string_utils.rb"), <<~'RUBY')
    require "minitest/autorun"
    require "string_utils"

    class TestStringUtils < Minitest::Test
      def test_camelize
        assert_equal "HelloWorld", StringUtils.camelize("hello_world")
      end

      def test_snake_case
        assert_equal "hello_world", StringUtils.snake_case("HelloWorld")
      end

      def test_truncate
        assert_equal "Hello...", StringUtils.truncate("Hello World", 8)
      end

      def test_slugify
        assert_equal "hello-world", StringUtils.slugify("Hello World!")
      end

      def test_version
        assert_equal "0.1.0", StringUtils::VERSION
      end
    end
  RUBY

  puts "\n--- Building gem ---"
  gem_file = nil
  Dir.chdir(gem_dir) do
    system("C:/Ruby34-x64/bin/ruby.exe C:/Ruby34-x64/bin/gem build string_utils.gemspec")
    gem_file = Dir["*.gem"].first
  end

  if gem_file
    puts "\nBuilt: #{gem_file}"

    puts "\n--- Installing ---"
    system("C:/Ruby34-x64/bin/ruby.exe C:/Ruby34-x64/bin/gem install #{File.join(gem_dir, gem_file)} --local --no-document")

    puts "\n--- Testing ---"
    system("C:/Ruby34-x64/bin/ruby.exe -e 'require \"string_utils\"; puts StringUtils.camelize(\"hello_world\")'")
    system("C:/Ruby34-x64/bin/ruby.exe -e 'require \"string_utils\"; puts StringUtils.slugify(\"Hello World!\")'")
    system("C:/Ruby34-x64/bin/ruby.exe -I#{File.join(gem_dir, 'lib')} #{File.join(gem_dir, 'test', 'test_string_utils.rb')}")
  end
end

puts "\nPROJECT-COMPLETE"
