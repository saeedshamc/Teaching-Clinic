# جلسه ۸۰ — Minitest Mocks Demo
require 'fileutils'
require 'ostruct'

puts "=== Minitest Mocks & Stubs Demo ==="

test_dir = File.join(Dir.pwd, "tmp_mocks")
FileUtils.mkdir_p(test_dir)

test_code = <<~'RUBY'
  require 'minitest/autorun'
  require 'minitest/mock'
  require 'ostruct'

  # کلاس تحت تست با dependency injection
  class ApiClient
    def initialize(http) = @http = http
    def fetch_users = @http.get("/users")
    def create_user(data) = @http.post("/users", data)
  end

  class User
    def admin? = false
    def name = "Regular User"
  end

  class OrderProcessor
    def initialize(payment, notifier) = (@payment, @notifier = payment, notifier)

    def process(order)
      @payment.charge(order.total)
      @notifier.send_confirmation(order.id)
    end
  end

  class MockTest < Minitest::Test
    def test_mock_http_get
      mock_http = Minitest::Mock.new
      mock_http.expect(:get, '[{"name":"Alice"}]', ["/users"])

      client = ApiClient.new(mock_http)
      result = client.fetch_users

      assert_equal '[{"name":"Alice"}]', result
      mock_http.verify
    end

    def test_mock_multiple_calls
      mock_http = Minitest::Mock.new
      mock_http.expect(:get, "resp1", ["/a"])
      mock_http.expect(:post, "created", ["/users", { name: "Bob" }])

      client = ApiClient.new(mock_http)
      client.fetch_users rescue nil  # /a different path, would fail
      # Actually test with correct calls:
      mock_http2 = Minitest::Mock.new
      mock_http2.expect(:get, "resp1", ["/users"])
      mock_http2.expect(:post, "created", ["/users", { name: "Bob" }])

      client2 = ApiClient.new(mock_http2)
      assert_equal "resp1", client2.fetch_users
      assert_equal "created", client2.create_user({ name: "Bob" })
      mock_http2.verify
    end

    def test_stub_method
      user = User.new
      user.stub(:admin?, true) do
        assert user.admin?, "Should be admin inside stub"
      end
      refute user.admin?, "Should not be admin outside stub"
    end

    def test_stub_class_method
      Time.stub(:now, Time.at(0)) do
        assert_equal Time.at(0), Time.now
      end
    end

    def test_order_processor_with_mocks
      payment = Minitest::Mock.new
      notifier = Minitest::Mock.new

      payment.expect(:charge, true, [100.0])
      notifier.expect(:send_confirmation, true, [123])

      processor = OrderProcessor.new(payment, notifier)
      order = OpenStruct.new(total: 100.0, id: 123)
      processor.process(order)

      payment.verify
      notifier.verify
    end

    def test_unexpected_call_raises
      mock = Minitest::Mock.new
      mock.expect(:known_method, "ok")
      # Calling unknown method should raise MockExpectationError
      assert_raises(NoMethodError) { mock.unknown_method }
    end
  end
RUBY

test_file = File.join(test_dir, "test_mocks.rb")
File.write(test_file, test_code)

puts "--- Running mock tests ---"
system("C:/Ruby34-x64/bin/ruby.exe #{test_file}")

FileUtils.rm_rf(test_dir)
puts "\nSESSION80-OK"
