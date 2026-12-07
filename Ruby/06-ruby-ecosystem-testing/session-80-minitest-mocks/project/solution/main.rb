# پروژهٔ جلسه ۸۰ — Payment Gateway Mock Tests Solution
require 'fileutils'

puts "=== Payment Gateway with Mock Tests ==="

project_dir = File.join(Dir.pwd, "payment_project")
FileUtils.mkdir_p(File.join(project_dir, "lib"))
FileUtils.mkdir_p(File.join(project_dir, "test"))

# lib/payment_gateway.rb
File.write(File.join(project_dir, "lib", "payment_gateway.rb"), <<~'RUBY')
  class Transaction
    attr_reader :id, :amount, :status, :timestamp

    def initialize(id, amount)
      @id = id
      @amount = amount
      @status = :pending
      @timestamp = Time.now
    end

    def success! = @status = :success
    def failure! = @status = :failure
    def refunded! = @status = :refunded

    def successful? = @status == :success
    def failed? = @status == :failure
    def refunded? = @status == :refunded
  end

  class PaymentGateway
    def initialize(api_client, max_retries: 3)
      @api = api_client
      @max_retries = max_retries
    end

    def charge(amount)
      retries = 0
      begin
        response = @api.charge(amount)
        if response[:success]
          Transaction.new(response[:transaction_id], amount).tap(&:success!)
        else
          raise "Charge failed: #{response[:error]}"
        end
      rescue => e
        retries += 1
        retry if retries < @max_retries
        Transaction.new("failed_#{retries}", amount).tap(&:failure!)
      end
    end

    def refund(transaction_id)
      response = @api.refund(transaction_id)
      if response[:success]
        Transaction.new(transaction_id, 0).tap(&:refunded!)
      else
        raise "Refund failed: #{response[:error]}"
      end
    end
  end
RUBY

# test/test_payment_gateway.rb
File.write(File.join(project_dir, "test", "test_payment_gateway.rb"), <<~'RUBY')
  $LOAD_PATH.unshift File.expand_path("../lib", __dir__)
  require 'minitest/autorun'
  require 'minitest/mock'
  require 'payment_gateway'

  class PaymentGatewayTest < Minitest::Test
    def test_successful_charge
      api = Minitest::Mock.new
      api.expect(:charge, { success: true, transaction_id: "txn_123" }, [100.0])

      gateway = PaymentGateway.new(api)
      transaction = gateway.charge(100.0)

      assert transaction.successful?
      assert_equal "txn_123", transaction.id
      assert_equal 100.0, transaction.amount
      api.verify
    end

    def test_failed_charge_with_retry
      api = Minitest::Mock.new
      api.expect(:charge, { success: false, error: "insufficient_funds" }, [50.0])
      api.expect(:charge, { success: false, error: "insufficient_funds" }, [50.0])
      api.expect(:charge, { success: false, error: "insufficient_funds" }, [50.0])

      gateway = PaymentGateway.new(api, max_retries: 3)
      transaction = gateway.charge(50.0)

      assert transaction.failed?
      api.verify
    end

    def test_charge_succeeds_on_retry
      api = Minitest::Mock.new
      api.expect(:charge, { success: false, error: "timeout" }, [75.0])
      api.expect(:charge, { success: true, transaction_id: "txn_456" }, [75.0])

      gateway = PaymentGateway.new(api, max_retries: 3)
      transaction = gateway.charge(75.0)

      assert transaction.successful?
      assert_equal "txn_456", transaction.id
      api.verify
    end

    def test_successful_refund
      api = Minitest::Mock.new
      api.expect(:refund, { success: true }, ["txn_123"])

      gateway = PaymentGateway.new(api)
      transaction = gateway.refund("txn_123")

      assert transaction.refunded?
      api.verify
    end

    def test_failed_refund
      api = Minitest::Mock.new
      api.expect(:refund, { success: false, error: "already_refunded" }, ["txn_123"])

      gateway = PaymentGateway.new(api)
      assert_raises(RuntimeError) { gateway.refund("txn_123") }
      api.verify
    end

    def test_transaction_timestamp
      Time.stub(:now, Time.at(0)) do
        transaction = Transaction.new("t1", 10.0)
        assert_equal Time.at(0), transaction.timestamp
      end
    end
  end
RUBY

puts "Project created:"
Dir.glob(File.join(project_dir, "**", "*")).each do |f|
  puts "  #{f.sub(project_dir, '')}"
end

puts "\n--- Running tests ---"
system("C:/Ruby34-x64/bin/ruby.exe -I lib -I test test/test_payment_gateway.rb", chdir: project_dir)

puts "\nCleaning up..."
FileUtils.rm_rf(project_dir)

puts "\nPROJECT-COMPLETE"
