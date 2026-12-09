# جلسه ۱۰۵ — کد دمو: Redis Client
require 'socket'
$stdout.sync = true

puts "=== Redis Client (RESP) ==="

# RESP Encoder/Decoder
class RESP
  # Encode command: ["GET", "key"] → "*2\r\n$3\r\nGET\r\n$3\r\nkey\r\n"
  def self.encode_command(*args)
    parts = ["*#{args.length}\r\n"]
    args.each do |arg|
      str = arg.to_s
      parts << "$#{str.bytesize}\r\n#{str}\r\n"
    end
    parts.join
  end

  # Decode response
  def self.decode(io)
    line = io.gets
    return nil if line.nil?

    type = line[0]
    data = line[1..-3]  # remove \r\n

    case type
    when "+"  # Simple string
      data
    when "-"  # Error
      raise "Redis error: #{data}"
    when ":"  # Integer
      data.to_i
    when "$"  # Bulk string
      length = data.to_i
      return nil if length == -1
      content = io.read(length)
      io.read(2)  # \r\n
      content
    when "*"  # Array
      count = data.to_i
      return nil if count == -1
      count.times.map { decode(io) }
    else
      raise "Unknown RESP type: #{type}"
    end
  end
end

# Redis Client
class RedisClient
  attr_reader :host, :port

  def initialize(host: "localhost", port: 6379)
    @host = host
    @port = port
    @socket = nil
  end

  def connect
    @socket = TCPSocket.new(@host, @port)
    # Test connection with PING
    pong = send_command("PING")
    raise "Connection failed" unless pong == "PONG"
    pong
  end

  def disconnect
    @socket.close if @socket
    @socket = nil
  end

  def send_command(*args)
    raise "Not connected" unless @socket
    @socket.write(RESP.encode_command(*args))
    RESP.decode(@socket)
  end

  # Commands
  def get(key)
    send_command("GET", key)
  end

  def set(key, value)
    send_command("SET", key, value)
    "OK"
  end

  def del(*keys)
    send_command("DEL", *keys)
  end

  def exists(key)
    send_command("EXISTS", key) == 1
  end

  def incr(key)
    send_command("INCR", key)
  end

  def incrby(key, amount)
    send_command("INCRBY", key, amount)
  end

  def expire(key, seconds)
    send_command("EXPIRE", key, seconds)
  end

  def ttl(key)
    send_command("TTL", key)
  end

  def keys(pattern = "*")
    send_command("KEYS", pattern)
  end

  def flushall
    send_command("FLUSHALL")
  end

  def ping
    send_command("PING")
  end
end

# Mock Redis Server
class MockRedisServer
  def initialize(port = 16379)
    @port = port
    @server = nil
    @data = {}
    @clients = []
  end

  def start
    @server = TCPServer.new(@port)
    puts "Mock Redis server on port #{@port}"
    @thread = Thread.new { accept_loop }
    @thread
  end

  def accept_loop
    loop do
      client = @server.accept
      @clients << client
      Thread.new { handle_client(client) }
    end
  rescue IOError, SystemCallError
    # server closed
  end

  def handle_client(client)
    loop do
      line = client.gets
      break if line.nil?

      # Parse RESP command
      if line.start_with?("*")
        count = line[1..].to_i
        args = []
        count.times do
          # Read bulk string header
          header = client.gets
          length = header[1..].to_i
          value = client.read(length + 2)[0...length]
          args << value
        end

        result = process_command(args)
        send_response(client, result)
      end
    end
  end

  def process_command(args)
    cmd = args[0].upcase
    case cmd
    when "PING"
      "+PONG\r\n"
    when "GET"
      value = @data[args[1]]
      value = value.to_s if value.is_a?(Integer)
      value ? "$#{value.bytesize}\r\n#{value}\r\n" : "$-1\r\n"
    when "SET"
      @data[args[1]] = args[2]
      "+OK\r\n"
    when "DEL"
      deleted = args[1..].count { |k| @data.delete(k) }
      ":#{deleted}\r\n"
    when "EXISTS"
      @data.key?(args[1]) ? ":1\r\n" : ":0\r\n"
    when "INCR"
      @data[args[1]] = (@data[args[1]] || 0).to_i + 1
      ":#{@data[args[1]]}\r\n"
    when "INCRBY"
      @data[args[1]] = (@data[args[1]] || 0).to_i + args[2].to_i
      ":#{@data[args[1]]}\r\n"
    when "EXPIRE"
      "+OK\r\n"
    when "TTL"
      ":-1\r\n"
    when "KEYS"
      pattern = args[1] || "*"
      keys = @data.keys.select { |k| k.match?(pattern.gsub("*", ".*")) }
      "*#{keys.length}\r\n" + keys.map { |k| "$#{k.bytesize}\r\n#{k}\r\n" }.join
    when "FLUSHALL"
      @data.clear
      "+OK\r\n"
    else
      "-ERR unknown command\r\n"
    end
  end

  def send_response(client, response)
    client.write(response)
  end

  def stop
    @server.close if @server
    @clients.each { |c| c.close rescue nil }
    @thread&.kill
  end
end

# Demo
puts "\n--- Starting mock server ---"
server = MockRedisServer.new(16379)
server.start
sleep 0.3

puts "\n--- Connecting client ---"
client = RedisClient.new(port: 16379)
puts "PING: #{client.connect}"

puts "\n--- Basic commands ---"
client.set("name", "Alice")
puts "SET name Alice → #{client.get("name")}"

client.set("age", "30")
puts "SET age 30 → #{client.get("age")}"

puts "EXISTS name: #{client.exists("name")}"
puts "EXISTS missing: #{client.exists("missing")}"

puts "\n--- INCR ---"
client.set("counter", "0")
client.incr("counter")
client.incr("counter")
puts "INCR counter twice → #{client.get("counter")}"

client.incrby("counter", 10)
puts "INCRBY 10 → #{client.get("counter")}"

puts "\n--- KEYS ---"
puts "KEYS *: #{client.keys("*").inspect}"

puts "\n--- DEL ---"
client.set("temp", "data")
puts "DEL temp: #{client.del("temp")}"
puts "GET temp: #{client.get("temp").inspect}"

puts "\n--- FLUSHALL ---"
client.flushall
puts "KEYS after flush: #{client.keys("*").inspect}"

client.disconnect
server.stop

puts "\nREDIS CLIENT OK"
