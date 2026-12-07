# جلسه ۸۲ — RSpec describe/context/it Demo
require 'fileutils'

puts "=== RSpec describe/context/it Demo ==="

project_dir = File.join(Dir.pwd, "tmp_rspec2")
FileUtils.mkdir_p(File.join(project_dir, "lib"))
FileUtils.mkdir_p(File.join(project_dir, "spec"))

File.write(File.join(project_dir, "lib", "bank.rb"), <<~'RUBY')
  class BankAccount
    attr_reader :balance, :owner

    def initialize(owner, balance = 0)
      @owner = owner
      @balance = balance
    end

    def deposit(amount)
      @balance += amount
    end

    def withdraw(amount)
      raise "Insufficient funds" if amount > @balance
      @balance -= amount
    end

    def transfer_to(other, amount)
      withdraw(amount)
      other.deposit(amount)
    end
  end
RUBY

File.write(File.join(project_dir, "spec", "spec_helper.rb"), <<~'RUBY')
  $LOAD_PATH.unshift File.expand_path("../lib", __dir__)
  require 'bank'
RUBY

File.write(File.join(project_dir, "spec", "bank_spec.rb"), <<~'RUBY')
  require 'spec_helper'

  RSpec.describe BankAccount do
    subject(:account) { described_class.new("Alice", 100) }
    let(:other_account) { described_class.new("Bob", 50) }

    describe "#initialize" do
      it "sets owner and balance" do
        expect(account.owner).to eq("Alice")
        expect(account.balance).to eq(100)
      end
    end

    describe "#deposit" do
      it "increases balance" do
        expect { account.deposit(50) }.to change { account.balance }.by(50)
      end
    end

    describe "#withdraw" do
      context "when sufficient funds" do
        it "decreases balance" do
          expect { account.withdraw(30) }.to change { account.balance }.by(-30)
        end
      end

      context "when insufficient funds" do
        it "raises an error" do
          expect { account.withdraw(200) }.to raise_error("Insufficient funds")
        end
      end
    end

    describe "#transfer_to" do
      it "moves money between accounts" do
        expect { account.transfer_to(other_account, 40) }
          .to change { account.balance }.by(-40)
          .and change { other_account.balance }.by(40)
      end
    end
  end
RUBY

# Shared examples demo
File.write(File.join(project_dir, "spec", "shared_examples_spec.rb"), <<~'RUBY')
  require 'spec_helper'

  RSpec.shared_examples "a balanceable account" do
    it "has a balance" do
      expect(subject.balance).to be_a(Numeric)
    end

    it "can deposit" do
      expect { subject.deposit(10) }.to change { subject.balance }
    end
  end

  RSpec.describe BankAccount do
    subject { described_class.new("Test", 0) }
    it_behaves_like "a balanceable account"
  end
RUBY

puts "--- Running rspec ---"
rspec_env = { "PATH" => "C:/Ruby34-x64/bin;#{ENV["PATH"]}" }
system(rspec_env, "rspec spec --format documentation", chdir: project_dir)

FileUtils.rm_rf(project_dir)
puts "\nSESSION82-OK"
