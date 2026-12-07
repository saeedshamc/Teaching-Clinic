# پروژهٔ جلسه ۸۲ — Shopping Cart RSpec Solution
require 'fileutils'

puts "=== Shopping Cart with RSpec ==="

project_dir = File.join(Dir.pwd, "cart_project")
FileUtils.mkdir_p(File.join(project_dir, "lib"))
FileUtils.mkdir_p(File.join(project_dir, "spec"))

File.write(File.join(project_dir, "lib", "cart.rb"), <<~'RUBY')
  class CartItem
    attr_reader :name, :price, :quantity

    def initialize(name, price, quantity = 1)
      @name = name
      @price = price
      @quantity = quantity
    end

    def total = @price * @quantity
    def increment(qty = 1) = @quantity += qty
    def decrement(qty = 1) = @quantity = [@quantity - qty, 0].max
  end

  class ShoppingCart
    attr_reader :items

    def initialize
      @items = []
      @checked_out = false
    end

    def add_item(name, price, quantity = 1)
      raise "Cart already checked out" if @checked_out
      existing = @items.find { |i| i.name == name }
      if existing
        existing.increment(quantity)
      else
        @items << CartItem.new(name, price, quantity)
      end
    end

    def remove_item(name)
      @items.reject! { |i| i.name == name }
    end

    def update_quantity(name, quantity)
      item = @items.find { |i| i.name == name }
      raise "Item not found" unless item
      item.instance_variable_set(:@quantity, quantity)
    end

    def clear
      @items.clear
      @checked_out = false
    end

    def total
      @items.sum(&:total)
    end

    def item_count
      @items.sum(&:quantity)
    end

    def empty? = @items.empty?
    def checked_out? = @checked_out

    def checkout(customer_name)
      raise "Cannot checkout empty cart" if empty?
      raise "Already checked out" if @checked_out
      @checked_out = true
      { customer: customer_name, total: total, items: @items.size }
    end
  end
RUBY

File.write(File.join(project_dir, "spec", "spec_helper.rb"), <<~'RUBY')
  $LOAD_PATH.unshift File.expand_path("../lib", __dir__)
  require 'cart'
RUBY

File.write(File.join(project_dir, "spec", "cart_spec.rb"), <<~'RUBY')
  require 'spec_helper'

  RSpec.shared_examples "a modifiable cart" do
    it "allows adding items" do
      expect { subject.add_item("Widget", 10) }.to change { subject.item_count }.by(1)
    end

    it "allows removing items" do
      subject.add_item("Widget", 10)
      expect { subject.remove_item("Widget") }.to change { subject.item_count }.by(-1)
    end
  end

  RSpec.describe ShoppingCart do
    subject(:cart) { described_class.new }

    describe "#initialize" do
      it "starts empty" do
        expect(cart).to be_empty
        expect(cart.items).to be_empty
      end
    end

    describe "#add_item" do
      it "adds a new item" do
        cart.add_item("Widget", 10.0)
        expect(cart.items.size).to eq(1)
      end

      it "increments quantity for existing item" do
        cart.add_item("Widget", 10.0)
        cart.add_item("Widget", 10.0, 2)
        expect(cart.item_count).to eq(3)
      end
    end

    describe "#remove_item" do
      before { cart.add_item("Widget", 10.0) }

      it "removes the item" do
        cart.remove_item("Widget")
        expect(cart).to be_empty
      end
    end

    describe "#total" do
      before do
        cart.add_item("A", 10.0, 2)
        cart.add_item("B", 5.0, 1)
      end

      it "calculates correct total" do
        expect(cart.total).to eq(25.0)
      end
    end

    describe "#checkout" do
      context "when cart has items" do
        before { cart.add_item("Widget", 10.0) }

        it "returns order details" do
          result = cart.checkout("Alice")
          expect(result[:customer]).to eq("Alice")
          expect(result[:total]).to eq(10.0)
        end

        it "marks cart as checked out" do
          cart.checkout("Alice")
          expect(cart).to be_checked_out
        end

        it "prevents further modifications" do
          cart.checkout("Alice")
          expect { cart.add_item("New", 5) }.to raise_error("Cart already checked out")
        end
      end

      context "when cart is empty" do
        it "raises an error" do
          expect { cart.checkout("Alice") }.to raise_error("Cannot checkout empty cart")
        end
      end
    end

    it_behaves_like "a modifiable cart"
  end
RUBY

puts "Project created:"
Dir.glob(File.join(project_dir, "**", "*")).each do |f|
  puts "  #{f.sub(project_dir, '')}"
end

puts "\n--- Running rspec ---"
rspec_env = { "PATH" => "C:/Ruby34-x64/bin;#{ENV["PATH"]}" }
system(rspec_env, "rspec spec --format documentation", chdir: project_dir)

puts "\nCleaning up..."
FileUtils.rm_rf(project_dir)

puts "\nPROJECT-COMPLETE"
