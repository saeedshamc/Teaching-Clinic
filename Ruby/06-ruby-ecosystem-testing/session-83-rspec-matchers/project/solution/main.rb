# پروژهٔ جلسه ۸۳ — Inventory System RSpec Solution
require 'fileutils'

puts "=== Inventory System with RSpec Matchers ==="

project_dir = File.join(Dir.pwd, "inventory_project")
FileUtils.mkdir_p(File.join(project_dir, "lib"))
FileUtils.mkdir_p(File.join(project_dir, "spec"))

File.write(File.join(project_dir, "lib", "inventory.rb"), <<~'RUBY')
  class Product
    attr_accessor :name, :price, :stock, :low_stock_threshold

    def initialize(name, price, stock = 0, threshold = 10)
      @name = name
      @price = price
      @stock = stock
      @low_stock_threshold = threshold
    end

    def low_stock? = @stock < @low_stock_threshold
    def value = @price * @stock
    def restock_alert = low_stock? ? "#{@name}: only #{@stock} left" : nil
  end

  class Inventory
    attr_reader :products

    def initialize
      @products = []
    end

    def add_product(name, price, stock = 0, threshold = 10)
      @products << Product.new(name, price, stock, threshold)
    end

    def remove_product(name)
      @products.reject! { |p| p.name == name }
    end

    def find_product(name)
      @products.find { |p| p.name == name }
    end

    def update_stock(name, quantity)
      product = find_product(name)
      raise "Product not found" unless product
      product.stock = quantity
    end

    def total_value
      @products.sum(&:value)
    end

    def product_count
      @products.size
    end

    def empty? = @products.empty?

    def low_stock_items
      @products.select(&:low_stock?)
    end

    def restock_alerts
      @products.map(&:restock_alert).compact
    end
  end
RUBY

File.write(File.join(project_dir, "spec", "spec_helper.rb"), <<~'RUBY')
  $LOAD_PATH.unshift File.expand_path("../lib", __dir__)
  require 'inventory'
RUBY

File.write(File.join(project_dir, "spec", "inventory_spec.rb"), <<~'RUBY')
  require 'spec_helper'

  RSpec::Matchers.define :be_low_stock do
    match { |product| product.low_stock? }
    failure_message { |product| "expected #{product.name} to be low stock" }
  end

  RSpec.describe Inventory do
    subject(:inventory) { described_class.new }

    before do
      inventory.add_product("Widget", 10.0, 100)
      inventory.add_product("Gadget", 25.0, 5, 10)  # low stock
    end

    describe "#initialize" do
      it "starts empty" do
        expect(described_class.new).to be_empty
      end
    end

    describe "#add_product" do
      it "adds a product" do
        expect { inventory.add_product("New", 5.0) }.to change { inventory.product_count }.by(1)
      end
    end

    describe "#find_product" do
      it "finds by name" do
        product = inventory.find_product("Widget")
        expect(product).not_to be_nil
        expect(product.price).to eq(10.0)
      end

      it "returns nil for missing" do
        expect(inventory.find_product("Missing")).to be_nil
      end
    end

    describe "#update_stock" do
      it "updates stock quantity" do
        expect { inventory.update_stock("Widget", 50) }.to change {
          inventory.find_product("Widget").stock
        }.from(100).to(50)
      end

      it "raises for missing product" do
        expect { inventory.update_stock("Missing", 10) }.to raise_error("Product not found")
      end
    end

    describe "#total_value" do
      it "calculates total inventory value" do
        # Widget: 10*100=1000, Gadget: 25*5=125
        expect(inventory.total_value).to eq(1125.0)
      end
    end

    describe "#low_stock_items" do
      it "returns items below threshold" do
        low = inventory.low_stock_items
        expect(low.size).to eq(1)
        expect(low.first.name).to eq("Gadget")
      end
    end

    describe "#restock_alerts" do
      it "generates alerts for low stock" do
        alerts = inventory.restock_alerts
        expect(alerts).to include(/Gadget/)
        expect(alerts).not_to include(/Widget/)
      end
    end

    describe "product validation" do
      it "has valid prices" do
        inventory.products.each do |p|
          expect(p.price).to be > 0
        end
      end

      it "all products have names" do
        expect(inventory.products.map(&:name)).to all(be_a(String))
      end
    end

    describe "custom matcher" do
      it "identifies low stock product" do
        gadget = inventory.find_product("Gadget")
        widget = inventory.find_product("Widget")
        expect(gadget).to be_low_stock
        expect(widget).not_to be_low_stock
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
