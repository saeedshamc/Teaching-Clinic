# پروژهٔ جلسه ۷۹ — Validation Library Solution
require 'fileutils'

puts "=== Validation Library with Tests ==="

project_dir = File.join(Dir.pwd, "validator_project")
FileUtils.mkdir_p(File.join(project_dir, "lib"))
FileUtils.mkdir_p(File.join(project_dir, "test"))

# lib/validator.rb
File.write(File.join(project_dir, "lib", "validator.rb"), <<~'RUBY')
  class Validator
    attr_reader :errors

    def initialize
      @rules = {}
      @errors = []
    end

    def validates(field, **options)
      @rules[field] = options
      self
    end

    def validate(data)
      @errors = []
      @rules.each do |field, rules|
        value = data[field]
        check_presence(field, value, rules)
        check_length(field, value, rules)
        check_format(field, value, rules)
        check_inclusion(field, value, rules)
      end
      @errors.empty?
    end

    private

    def check_presence(field, value, rules)
      return unless rules[:presence]
      if value.nil? || value.to_s.empty?
        @errors << "#{field} can't be blank"
      end
    end

    def check_length(field, value, rules)
      return unless rules[:length] && value.is_a?(String)
      opts = rules[:length]
      len = value.length
      @errors << "#{field} is too short" if opts[:min] && len < opts[:min]
      @errors << "#{field} is too long" if opts[:max] && len > opts[:max]
    end

    def check_format(field, value, rules)
      return unless rules[:format] && value.is_a?(String)
      pattern = rules[:format]
      @errors << "#{field} has invalid format" unless value =~ pattern
    end

    def check_inclusion(field, value, rules)
      return unless rules[:inclusion]
      allowed = rules[:inclusion]
      @errors << "#{field} is not included in the list" unless allowed.include?(value)
    end
  end
RUBY

# test/test_validator.rb
File.write(File.join(project_dir, "test", "test_validator.rb"), <<~'RUBY')
  $LOAD_PATH.unshift File.expand_path("../lib", __dir__)
  require 'minitest/autorun'
  require 'validator'

  class ValidatorTest < Minitest::Test
    def setup
      @validator = Validator.new
      @validator.validates :name, presence: true, length: { min: 2, max: 50 }
      @validator.validates :email, presence: true, format: /\A[\w.]+@[\w.]+\.\w+\z/
      @validator.validates :age, presence: true, inclusion: [18, 21, 25, 30]
    end

    def test_valid_data
      data = { name: "Alice", email: "alice@example.com", age: 25 }
      assert @validator.validate(data), "Should be valid: #{@validator.errors}"
      assert_empty @validator.errors
    end

    def test_missing_name
      data = { name: "", email: "a@b.com", age: 25 }
      refute @validator.validate(data)
      assert_includes @validator.errors, "name can't be blank"
    end

    def test_name_too_short
      data = { name: "A", email: "a@b.com", age: 25 }
      refute @validator.validate(data)
      assert_includes @validator.errors, "name is too short"
    end

    def test_name_too_long
      data = { name: "A" * 51, email: "a@b.com", age: 25 }
      refute @validator.validate(data)
      assert_includes @validator.errors, "name is too long"
    end

    def test_invalid_email
      data = { name: "Alice", email: "not-an-email", age: 25 }
      refute @validator.validate(data)
      assert_includes @validator.errors, "email has invalid format"
    end

    def test_valid_email
      data = { name: "Alice", email: "user@example.com", age: 25 }
      assert @validator.validate(data)
    end

    def test_age_not_in_list
      data = { name: "Alice", email: "a@b.com", age: 99 }
      refute @validator.validate(data)
      assert_includes @validator.errors, "age is not included in the list"
    end

    def test_multiple_errors
      data = { name: "", email: "bad", age: 99 }
      refute @validator.validate(data)
      assert_operator @validator.errors.size, :>=, 3
    end

    def test_nil_values
      data = { name: nil, email: nil, age: nil }
      refute @validator.validate(data)
      assert_includes @validator.errors, "name can't be blank"
    end
  end
RUBY

puts "Project created:"
Dir.glob(File.join(project_dir, "**", "*")).each do |f|
  puts "  #{f.sub(project_dir, '')}"
end

puts "\n--- Running tests ---"
system("C:/Ruby34-x64/bin/ruby.exe -I lib -I test test/test_validator.rb", chdir: project_dir)

puts "\nCleaning up..."
FileUtils.rm_rf(project_dir)

puts "\nPROJECT-COMPLETE"
