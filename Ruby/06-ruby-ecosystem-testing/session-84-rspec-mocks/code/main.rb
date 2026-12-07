# جلسه ۸۴ — RSpec Mocks Demo
require 'fileutils'

puts "=== RSpec Mocks & Doubles Demo ==="

project_dir = File.join(Dir.pwd, "tmp_rspec_mocks")
FileUtils.mkdir_p(File.join(project_dir, "lib"))
FileUtils.mkdir_p(File.join(project_dir, "spec"))

File.write(File.join(project_dir, "lib", "services.rb"), <<~'RUBY')
  class HttpClient
    def get(path) = "GET #{path}"
    def post(path, data) = "POST #{path}: #{data}"
  end

  class ApiClient
    def initialize(http) = @http = http
    def fetch_users = @http.get("/users")
    def create_user(data) = @http.post("/users", data)
  end

  class OrderProcessor
    def initialize(payment, notifier) = (@payment, @notifier = payment, notifier)

    def process(order)
      @payment.charge(order[:total])
      @notifier.send_confirmation(order[:id])
      { success: true, order_id: order[:id] }
    end
  end
RUBY

File.write(File.join(project_dir, "spec", "spec_helper.rb"), <<~'RUBY')
  $LOAD_PATH.unshift File.expand_path("../lib", __dir__)
  require 'services'
RUBY

File.write(File.join(project_dir, "spec", "mocks_spec.rb"), <<~'RUBY')
  require 'spec_helper'

  RSpec.describe ApiClient do
    let(:http) { instance_double(HttpClient) }
    let(:client) { described_class.new(http) }

    describe "#fetch_users" do
      it "calls http.get with correct path" do
        expect(http).to receive(:get).with("/users").and_return("users_data")
        expect(client.fetch_users).to eq("users_data")
      end
    end

    describe "#create_user" do
      it "calls http.post with data" do
        expect(http).to receive(:post).with("/users", { name: "Alice" }).and_return("created")
        expect(client.create_user({ name: "Alice" })).to eq("created")
      end
    end
  end

  RSpec.describe OrderProcessor do
    let(:payment) { double("PaymentGateway") }
    let(:notifier) { double("Notifier") }
    let(:processor) { described_class.new(payment, notifier) }
    let(:order) { { id: "ORD-1", total: 100.0 } }

    it "charges and notifies" do
      expect(payment).to receive(:charge).with(100.0).and_return(true)
      expect(notifier).to receive(:send_confirmation).with("ORD-1").and_return(true)

      result = processor.process(order)
      expect(result[:success]).to be true
    end

    it "uses allow for stubs" do
      allow(payment).to receive(:charge).and_return(true)
      allow(notifier).to receive(:send_confirmation).and_return(true)

      result = processor.process(order)
      expect(result[:order_id]).to eq("ORD-1")
    end
  end

  RSpec.describe "allow vs expect" do
    let(:service) { double("Service") }

    it "allow is for stubs (no verification)" do
      allow(service).to receive(:call).and_return("stubbed")
      # Even if not called, no error
    end

    it "expect verifies the call happened" do
      expect(service).to receive(:call).once.and_return("mocked")
      service.call
    end
  end

  RSpec.describe "and_return/and_raise" do
    let(:api) { double("API") }

    it "returns different values" do
      allow(api).to receive(:status).and_return("ok", "error", "ok")
      expect(api.status).to eq("ok")
      expect(api.status).to eq("error")
      expect(api.status).to eq("ok")
    end

    it "raises errors" do
      allow(api).to receive(:fail).and_raise(StandardError, "API down")
      expect { api.fail }.to raise_error(StandardError, "API down")
    end
  end
RUBY

puts "--- Running rspec ---"
rspec_env = { "PATH" => "C:/Ruby34-x64/bin;#{ENV["PATH"]}" }
system(rspec_env, "rspec spec --format documentation", chdir: project_dir)

FileUtils.rm_rf(project_dir)
puts "\nSESSION84-OK"
