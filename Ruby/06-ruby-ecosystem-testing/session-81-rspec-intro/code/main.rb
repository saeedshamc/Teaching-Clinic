# جلسه ۸۱ — RSpec Demo
require 'fileutils'

puts "=== RSpec Intro Demo ==="

project_dir = File.join(Dir.pwd, "tmp_rspec")
FileUtils.mkdir_p(File.join(project_dir, "lib"))
FileUtils.mkdir_p(File.join(project_dir, "spec"))

# lib/calculator.rb
File.write(File.join(project_dir, "lib", "calculator.rb"), <<~'RUBY')
  class Calculator
    def add(a, b) = a + b
    def subtract(a, b) = a - b
    def multiply(a, b) = a * b

    def divide(a, b)
      raise ArgumentError, "Division by zero" if b == 0
      a.to_f / b
    end
  end
RUBY

# spec/spec_helper.rb
File.write(File.join(project_dir, "spec", "spec_helper.rb"), <<~'RUBY')
  $LOAD_PATH.unshift File.expand_path("../lib", __dir__)
  require 'calculator'
RUBY

# spec/calculator_spec.rb
File.write(File.join(project_dir, "spec", "calculator_spec.rb"), <<~'RUBY')
  require 'spec_helper'

  RSpec.describe Calculator do
    let(:calc) { Calculator.new }

    describe "#add" do
      it "adds two numbers" do
        expect(calc.add(2, 3)).to eq(5)
      end

      it "handles negative numbers" do
        expect(calc.add(-2, -3)).to eq(-5)
      end
    end

    describe "#subtract" do
      it "subtracts two numbers" do
        expect(calc.subtract(5, 3)).to eq(2)
      end
    end

    describe "#multiply" do
      it "multiplies two numbers" do
        expect(calc.multiply(3, 4)).to eq(12)
      end
    end

    describe "#divide" do
      it "divides two numbers" do
        expect(calc.divide(10, 2)).to eq(5.0)
      end

      it "raises on division by zero" do
        expect { calc.divide(1, 0) }.to raise_error(ArgumentError)
      end
    end
  end
RUBY

puts "Project structure:"
Dir.glob(File.join(project_dir, "**", "*")).each do |f|
  puts "  #{f.sub(project_dir, '')}"
end

puts "\n--- Running rspec ---"
rspec_env = { "PATH" => "C:/Ruby34-x64/bin;#{ENV["PATH"]}" }
system(rspec_env, "rspec spec --format documentation", chdir: project_dir)

FileUtils.rm_rf(project_dir)
puts "\nSESSION81-OK"
