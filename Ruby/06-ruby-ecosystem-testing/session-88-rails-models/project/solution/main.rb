# پروژهٔ جلسه ۸۸ — E-commerce Models Solution
require 'fileutils'

puts "=== E-commerce Models with ActiveRecord ==="

app_dir = File.join(Dir.pwd, "ecommerce_app")

RAILS_NEW = "C:/Ruby34-x64/bin/rails.bat new #{app_dir} " \
  "--minimal --skip-git --skip-solid --skip-kamal --skip-dev-gems " \
  "--skip-docker --skip-ci --skip-rubocop --skip-brakeman " \
  "--skip-bundler-audit --skip-thruster --skip-bootsnap " \
  "--skip-test --skip-system-test --skip-action-mailbox " \
  "--skip-action-text --skip-action-cable --skip-active-storage " \
  "--skip-active-job --skip-jbuilder --skip-hotwire --skip-javascript --skip-bundle"

unless File.exist?(File.join(app_dir, "config", "application.rb"))
  puts "Creating Rails app..."
  system(RAILS_NEW, exception: true)
end

minimal_gemfile = <<~'GEMFILE'
  source "https://rubygems.org"

  gem "railties", "~> 8.1.4"
  gem "activerecord", "~> 8.1.4"
  gem "actionpack", "~> 8.1.4"
  gem "actionview", "~> 8.1.4"
  gem "activemodel", "~> 8.1.4"
  gem "activesupport", "~> 8.1.4"
  gem "propshaft"
  gem "sqlite3", ">= 2.1"
  gem "tzinfo-data", platforms: %i[windows jruby]
GEMFILE

File.write(File.join(app_dir, "Gemfile"), minimal_gemfile)
FileUtils.rm_f(File.join(app_dir, "Gemfile.lock"))
system("C:/Ruby34-x64/bin/ruby.exe C:/Ruby34-x64/bin/bundle install --local", chdir: app_dir)

puts "\n--- Creating models ---"
system("C:/Ruby34-x64/bin/ruby.exe bin/rails generate model User name:string email:string", chdir: app_dir)
system("C:/Ruby34-x64/bin/ruby.exe bin/rails generate model Product name:string description:text price:decimal stock:integer slug:string active:boolean", chdir: app_dir)
system("C:/Ruby34-x64/bin/ruby.exe bin/rails generate model Order user:references total:decimal status:string order_number:string", chdir: app_dir)
system("C:/Ruby34-x64/bin/ruby.exe bin/rails generate model OrderItem order:references product:references quantity:integer price:decimal", chdir: app_dir)
system("C:/Ruby34-x64/bin/ruby.exe bin/rails generate model Review product:references user:references rating:integer comment:text", chdir: app_dir)

puts "\n--- Migrating ---"
system("C:/Ruby34-x64/bin/ruby.exe bin/rails db:migrate", chdir: app_dir)

# Models
File.write(File.join(app_dir, "app", "models", "user.rb"), <<~'RUBY')
  class User < ApplicationRecord
    has_many :orders, dependent: :destroy
    has_many :reviews, dependent: :destroy
    has_many :order_items, through: :orders
    has_many :products, through: :order_items

    validates :name, presence: true
    validates :email, presence: true, uniqueness: true, format: { with: /\A[\w.]+@[\w.]+\.\w+\z/ }

    scope :recent, -> { order(created_at: :desc) }
  end
RUBY

File.write(File.join(app_dir, "app", "models", "product.rb"), <<~'RUBY')
  class Product < ApplicationRecord
    has_many :order_items, dependent: :destroy
    has_many :orders, through: :order_items
    has_many :reviews, dependent: :destroy
    has_many :reviewers, through: :reviews, source: :user

    validates :name, presence: true
    validates :price, numericality: { greater_than: 0 }
    validates :stock, numericality: { greater_than_or_equal_to: 0 }
    validates :slug, uniqueness: true

    scope :active, -> { where(active: true) }
    scope :in_stock, -> { where("stock > 0") }
    scope :expensive, -> { where("price > ?", 100) }

    before_validation :generate_slug
    before_save :check_stock

    def average_rating
      reviews.average(:rating)&.round(1) || 0
    end

    def in_stock?
      stock > 0 && active
    end

    private

    def generate_slug
      self.slug ||= name.parameterize
    end

    def check_stock
      self.stock = 0 if stock < 0
    end
  end
RUBY

File.write(File.join(app_dir, "app", "models", "order.rb"), <<~'RUBY')
  class Order < ApplicationRecord
    belongs_to :user
    has_many :order_items, dependent: :destroy
    has_many :products, through: :order_items

    STATUSES = %w[pending processing shipped delivered cancelled].freeze

    validates :status, inclusion: { in: STATUSES }
    validates :total, numericality: { greater_than_or_equal_to: 0 }, allow_nil: true

    scope :pending, -> { where(status: "pending") }
    scope :completed, -> { where(status: ["shipped", "delivered"]) }
    scope :recent, -> { order(created_at: :desc) }

    before_create :generate_order_number
    before_save :calculate_total

    def calculate_total
      self.total = order_items.sum { |item| item.price * item.quantity }
    end

    def add_item(product, quantity = 1)
      item = order_items.find_or_initialize_by(product: product)
      item.quantity = quantity
      item.price = product.price
      item.save!
      calculate_total
      save!
    end

    private

    def generate_order_number
      self.order_number ||= "ORD-#{Time.now.strftime("%Y%m%d")}-#{SecureRandom.hex(4).upcase}"
    end
  end
RUBY

File.write(File.join(app_dir, "app", "models", "order_item.rb"), <<~'RUBY')
  class OrderItem < ApplicationRecord
    belongs_to :order
    belongs_to :product

    validates :quantity, numericality: { greater_than: 0 }
    validates :price, numericality: { greater_than_or_equal_to: 0 }

    def total_price
      price * quantity
    end
  end
RUBY

File.write(File.join(app_dir, "app", "models", "review.rb"), <<~'RUBY')
  class Review < ApplicationRecord
    belongs_to :product
    belongs_to :user

    validates :rating, numericality: { greater_than_or_equal_to: 1, less_than_or_equal_to: 5 }
    validates :comment, presence: true, length: { minimum: 10 }

    scope :recent, -> { order(created_at: :desc) }
    scope :positive, -> { where("rating >= ?", 4) }
    scope :negative, -> { where("rating <= ?", 2) }
  end
RUBY

puts "\n--- Testing E-commerce models ---"
runner_script = <<~'RUNNER'
  alice = User.create!(name: "Alice", email: "alice@shop.com")
  bob = User.create!(name: "Bob", email: "bob@shop.com")

  laptop = Product.create!(name: "Laptop", description: "Gaming laptop", price: 999.99, stock: 10, active: true)
  mouse = Product.create!(name: "Mouse", description: "Wireless mouse", price: 29.99, stock: 50, active: true)
  keyboard = Product.create!(name: "Keyboard", description: "Mechanical keyboard", price: 79.99, stock: 0, active: true)

  puts "Products: #{Product.count}, Active: #{Product.active.count}, In stock: #{Product.in_stock.count}"

  order = alice.orders.create!(status: "pending")
  order.add_item(laptop, 1)
  order.add_item(mouse, 2)
  puts "Order total: $#{order.total} (#{order.order_items.count} items)"

  Review.create!(product: laptop, user: bob, rating: 5, comment: "Excellent laptop, very fast!")
  Review.create!(product: laptop, user: alice, rating: 4, comment: "Good but expensive")
  puts "Laptop avg rating: #{laptop.average_rating} (#{laptop.reviews.count} reviews)"

  puts "Alice orders: #{alice.orders.count}"
  puts "Alice products: #{alice.products.map(&:name).join(", ")}"
  puts "Laptop reviewers: #{laptop.reviewers.map(&:name).join(", ")}"

  puts "Expensive products: #{Product.expensive.count}"
  puts "Pending orders: #{Order.pending.count}"
  puts "Positive reviews: #{Review.positive.count}"

  puts "ECOMMERCE MODELS OK"
RUNNER

File.write(File.join(app_dir, "tmp_runner.rb"), runner_script)
system("C:/Ruby34-x64/bin/ruby.exe bin/rails runner tmp_runner.rb 2>&1", chdir: app_dir)
FileUtils.rm_f(File.join(app_dir, "tmp_runner.rb"))

puts "\nPROJECT-COMPLETE"
