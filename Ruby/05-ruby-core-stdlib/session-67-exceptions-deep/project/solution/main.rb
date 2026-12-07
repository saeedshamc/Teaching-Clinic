# پروژهٔ جلسه ۶۷ — Robust API Client Solution
require 'net/http'
require 'json'
require 'uri'
require 'logger'

puts "=== Robust API Client ==="

class APIError < StandardError; end
class NetworkError < APIError; end
class TimeoutError < APIError; end
class AuthenticationError < APIError; end
class RateLimitError < APIError; end
class ServerError < APIError; end

class RetryPolicy
  attr_reader :max_retries, :base_delay, :max_delay

  def initialize(max_retries = 3, base_delay = 1, max_delay = 30)
    @max_retries = max_retries
    @base_delay = base_delay
    @max_delay = max_delay
  end

  def delay(attempt)
    [@base_delay * (2**attempt), @max_delay].min
  end

  def should_retry?(error, attempt)
    attempt < @max_retries && retryable?(error)
  end

  private

  def retryable?(error)
    case error
    when NetworkError, TimeoutError, RateLimitError, ServerError
      true
    else
      false
    end
  end
end

class CircuitBreaker
  attr_reader :state, :failures, :threshold, :timeout

  def initialize(threshold = 5, timeout = 60)
    @threshold = threshold
    @timeout = timeout
    @failures = 0
    @last_failure = nil
    @state = :closed
  end

  def call
    check_state!

    begin
      result = yield
      on_success
      result
    rescue => e
      on_failure
      raise
    end
  end

  def reset
    @failures = 0
    @last_failure = nil
    @state = :closed
  end

  private

  def check_state!
    case @state
    when :open
      if @last_failure && Time.now - @last_failure > @timeout
        @state = :half_open
      else
        raise APIError, "Circuit breaker is open"
      end
    end
  end

  def on_success
    @failures = 0
    @state = :closed
  end

  def on_failure
    @failures += 1
    @last_failure = Time.now
    @state = :open if @failures >= @threshold
  end
end

class APIClient
  attr_reader :base_url, :retry_policy, :circuit_breaker, :logger

  def initialize(base_url, options = {})
    @base_url = base_url
    @retry_policy = options[:retry_policy] || RetryPolicy.new
    @circuit_breaker = options[:circuit_breaker] || CircuitBreaker.new
    @logger = options[:logger] || Logger.new($stdout)
    @timeout = options[:timeout] || 30
  end

  def get(path, params = {})
    request(:get, path, params)
  end

  def post(path, body = {})
    request(:post, path, nil, body)
  end

  def put(path, body = {})
    request(:put, path, nil, body)
  end

  def delete(path)
    request(:delete, path)
  end

  private

  def request(method, path, params = nil, body = nil)
    @circuit_breaker.call do
      attempt = 0

      begin
        attempt += 1
        logger.info("#{method.upcase} #{path} (attempt #{attempt})")

        response = execute_request(method, path, params, body)
        handle_response(response)

      rescue => e
        logger.error("Request failed: #{e.class} - #{e.message}")

        if @retry_policy.should_retry?(e, attempt)
          delay = @retry_policy.delay(attempt)
          logger.warn("Retrying in #{delay}s...")
          sleep(delay)
          retry
        else
          raise
        end
      end
    end
  end

  def execute_request(method, path, params, body)
    uri = URI.join(@base_url, path)
    uri.query = URI.encode_www_form(params) if params

    http = Net::HTTP.new(uri.host, uri.port)
    http.use_ssl = uri.scheme == "https"
    http.read_timeout = @timeout
    http.open_timeout = @timeout

    request = case method
    when :get
      Net::HTTP::Get.new(uri)
    when :post
      Net::HTTP::Post.new(uri)
    when :put
      Net::HTTP::Put.new(uri)
    when :delete
      Net::HTTP::Delete.new(uri)
    end

    if body
      request["Content-Type"] = "application/json"
      request.body = body.to_json
    end

    request["Accept"] = "application/json"
    request["User-Agent"] = "RubyAPIClient/1.0"

    http.request(request)
  rescue Net::OpenTimeout, Net::ReadTimeout => e
    raise TimeoutError, "Request timed out: #{e.message}"
  rescue SocketError, Errno::ECONNREFUSED => e
    raise NetworkError, "Network error: #{e.message}"
  end

  def handle_response(response)
    case response.code.to_i
    when 200..299
      logger.info("Success: #{response.code}")
      parse_response(response)
    when 401, 403
      raise AuthenticationError, "Authentication failed: #{response.code}"
    when 429
      raise RateLimitError, "Rate limit exceeded: #{response.code}"
    when 500..599
      raise ServerError, "Server error: #{response.code}"
    else
      raise APIError, "Unexpected response: #{response.code}"
    end
  end

  def parse_response(response)
    content_type = response["Content-Type"]

    if content_type&.include?("application/json")
      JSON.parse(response.body)
    else
      response.body
    end
  rescue JSON::ParserError => e
    logger.warn("Failed to parse JSON: #{e.message}")
    response.body
  end
end

# Mock response for testing
MockResponse = Struct.new(:code, :body) do
  def [](key)
    key == "Content-Type" ? "application/json" : nil
  end
end

# Test client with injected executor (no real network)
executor_calls = 0
fail_count = 2

client = APIClient.new("http://api.example.com", {
  retry_policy: RetryPolicy.new(3, 0, 1),
  circuit_breaker: CircuitBreaker.new(5, 10),
  logger: Logger.new(nil)  # silence logs
})

client.define_singleton_method(:execute_request) do |method, path, params, body|
  executor_calls += 1
  if executor_calls <= fail_count
    raise NetworkError, "Simulated network failure"
  end
  MockResponse.new("200", { users: [{ id: 1, name: "John" }] }.to_json)
end

puts "Testing API client with retries:"
result = client.get("/users")
puts "Result: #{result.inspect}"
puts "Executor calls: #{executor_calls}"

# Test circuit breaker
puts "\nTesting circuit breaker:"
breaker = CircuitBreaker.new(3, 5)

3.times do |i|
  begin
    breaker.call { raise "Service error #{i + 1}" }
  rescue => e
    puts "Attempt #{i + 1}: #{e.message}"
  end
end

begin
  breaker.call { "success" }
rescue => e
  puts "Circuit open: #{e.message}"
end

# Test retry policy
puts "\nTesting retry policy..."
policy = RetryPolicy.new(3, 1, 5)
puts "Delay for attempt 1: #{policy.delay(1)}s"
puts "Delay for attempt 2: #{policy.delay(2)}s"
puts "Delay for attempt 3: #{policy.delay(3)}s"

puts "\nPROJECT-COMPLETE"
