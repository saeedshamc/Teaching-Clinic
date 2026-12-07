# پروژهٔ جلسه ۸۱ — Order Processing RSpec Solution
require 'fileutils'

puts "=== Order Processing with RSpec ==="

project_dir = File.join(Dir.pwd, "order_project")
FileUtils.mkdir_p(File.join(project_dir, "lib"))
FileUtils.mkdir_p(File.join(project_dir, "spec"))

# lib/order.rb
File.write(File.join(project_dir, "lib", "order.rb"), <<~'RUBY')
  class Order
    attr_reader :items, :status, :id

    VALID_TRANSITIONS = {
      pending: [:confirmed, :cancelled],
      confirmed: [:shipped, :cancelled],
      shipped: [:delivered],
      delivered: [],
      cancelled: []
    }.freeze

    def initialize(id)
      @id = id
      @items = []
      @status = :pending
    end

    def add_item(name, price, quantity = 1)
      @items << { name: name, price: price, quantity: quantity }
    end

    def remove_item(name)
      @items.reject! { |i| i[:name] == name }
    end

    def calculate_total
      @items.sum { |i| i[:price] * i[:quantity] }
    end

    def item_count
      @items.sum { |i| i[:quantity] }
    end

    def empty?
      @items.empty?
    end

    def transition_to(new_status)
      allowed = VALID_TRANSITIONS[@status]
      raise "Invalid transition: #{@status} → #{new_status}" unless allowed.include?(new_status)
      raise "Cannot transition empty order" if new_status == :confirmed && empty?
      @status = new_status
    end

    def confirm! = transition_to(:confirmed)
    def ship! = transition_to(:shipped)
    def deliver! = transition_to(:delivered)
    def cancel! = transition_to(:cancelled)

    def pending? = @status == :pending
    def confirmed? = @status == :confirmed
    def shipped? = @status == :shipped
    def delivered? = @status == :delivered
    def cancelled? = @status == :cancelled
  end
RUBY

# spec/spec_helper.rb
File.write(File.join(project_dir, "spec", "spec_helper.rb"), <<~'RUBY')
  $LOAD_PATH.unshift File.expand_path("../lib", __dir__)
  require 'order'
RUBY

# spec/order_spec.rb
File.write(File.join(project_dir, "spec", "order_spec.rb"), <<~'RUBY')
  require 'spec_helper'

  RSpec.describe Order do
    let(:order) { Order.new("ORD-001") }

    describe "#initialize" do
      it "starts with pending status" do
        expect(order).to be_pending
      end

      it "has empty items" do
        expect(order.items).to be_empty
      end
    end

    describe "#add_item" do
      it "adds an item to the order" do
        order.add_item("Widget", 10.0)
        expect(order.items.size).to eq(1)
      end

      it "adds item with quantity" do
        order.add_item("Widget", 10.0, 3)
        expect(order.item_count).to eq(3)
      end
    end

    describe "#remove_item" do
      before { order.add_item("Widget", 10.0) }

      it "removes the item" do
        order.remove_item("Widget")
        expect(order.items).to be_empty
      end
    end

    describe "#calculate_total" do
      before do
        order.add_item("A", 10.0, 2)
        order.add_item("B", 5.0, 1)
      end

      it "calculates correct total" do
        expect(order.calculate_total).to eq(25.0)
      end
    end

    describe "state transitions" do
      context "when order has items" do
        before { order.add_item("Widget", 10.0) }

        it "can transition pending → confirmed" do
          order.confirm!
          expect(order).to be_confirmed
        end

        it "cannot skip to shipped" do
          expect { order.ship! }.to raise_error(RuntimeError)
        end

        it "can go through full lifecycle" do
          order.confirm!
          order.ship!
          order.deliver!
          expect(order).to be_delivered
        end
      end

      context "when order is empty" do
        it "cannot be confirmed" do
          expect { order.confirm! }.to raise_error(RuntimeError)
        end
      end

      context "when order is cancelled" do
        before do
          order.add_item("Widget", 10.0)
          order.cancel!
        end

        it "cannot be confirmed" do
          expect { order.confirm! }.to raise_error(RuntimeError)
        end
      end
    end
  end
RUBY

puts "Project created:"
Dir.glob(File.join(project_dir, "**", "*")).each do |f|
  puts "  #{f.sub(project_dir, '')}"
end

puts "\n--- Running rspec ---"
rspec_env = { "PATH" => "C:/Ruby34-x64/bin;#{ENV["PATH"]}" }
system(rspec_env, "rspec spec --format progress", chdir: project_dir)

puts "\nCleaning up..."
FileUtils.rm_rf(project_dir)

puts "\nPROJECT-COMPLETE"
