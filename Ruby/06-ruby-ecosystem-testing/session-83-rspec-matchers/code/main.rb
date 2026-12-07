# جلسه ۸۳ — RSpec Matchers Demo
require 'fileutils'

puts "=== RSpec Matchers Demo ==="

project_dir = File.join(Dir.pwd, "tmp_matchers")
FileUtils.mkdir_p(File.join(project_dir, "lib"))
FileUtils.mkdir_p(File.join(project_dir, "spec"))

File.write(File.join(project_dir, "lib", "user.rb"), <<~'RUBY')
  class User
    attr_accessor :name, :age, :email

    def initialize(name, age, email)
      @name = name
      @age = age
      @email = email
    end

    def valid?
      !name.empty? && age > 0 && email.include?("@")
    end

    def adult? = age >= 18
    def senior? = age >= 65
  end
RUBY

File.write(File.join(project_dir, "spec", "spec_helper.rb"), <<~'RUBY')
  $LOAD_PATH.unshift File.expand_path("../lib", __dir__)
  require 'user'
RUBY

File.write(File.join(project_dir, "spec", "user_spec.rb"), <<~'RUBY')
  require 'spec_helper'

  RSpec.describe User do
    let(:user) { User.new("Alice", 30, "alice@example.com") }

    describe "attributes" do
      it "has a name" do
        expect(user.name).to eq("Alice")
        expect(user).to respond_to(:name)
      end

      it "is an instance of User" do
        expect(user).to be_an_instance_of(User)
        expect(user).to be_kind_of(Object)
      end
    end

    describe "#valid?" do
      it "is valid with correct data" do
        expect(user).to be_valid
      end

      it "is invalid without email" do
        user.email = "not-an-email"
        expect(user).not_to be_valid
      end
    end

    describe "collections" do
      let(:users) { [User.new("A", 25, "a@b.c"), User.new("B", 30, "b@c.d")] }

      it "includes admin" do
        expect(users.map(&:name)).to include("A")
      end

      it "all are users" do
        expect(users).to all(be_a(User))
      end
    end

    describe "strings" do
      it "matches email pattern" do
        expect(user.email).to match(/\w+@\w+\.\w+/)
      end

      it "starts and ends correctly" do
        expect(user.name).to start_with("A")
        expect(user.name).to end_with("e")
      end
    end

    describe "numbers" do
      it "is adult" do
        expect(user.age).to be > 18
        expect(user).to be_adult
      end

      it "is within range" do
        expect(user.age).to be_between(18, 65).inclusive
      end
    end

    describe "changes" do
      it "changes name" do
        expect { user.name = "Bob" }.to change { user.name }.from("Alice").to("Bob")
      end
    end

    describe "output" do
      it "prints greeting" do
        expect { puts user.name }.to output("Alice\n").to_stdout
      end
    end

    describe "compound matchers" do
      it "is valid and adult" do
        expect(user).to be_valid.and be_adult
      end
    end
  end

  # Custom matcher demo
  RSpec::Matchers.define :be_a_multiple_of do |expected|
    match { |actual| actual % expected == 0 }
    failure_message { |actual| "expected #{actual} to be a multiple of #{expected}" }
  end

  RSpec.describe "custom matcher" do
    it "works" do
      expect(10).to be_a_multiple_of(5)
      expect(7).not_to be_a_multiple_of(5)
    end
  end
RUBY

puts "--- Running rspec ---"
rspec_env = { "PATH" => "C:/Ruby34-x64/bin;#{ENV["PATH"]}" }
system(rspec_env, "rspec spec --format progress", chdir: project_dir)

FileUtils.rm_rf(project_dir)
puts "\nSESSION83-OK"
