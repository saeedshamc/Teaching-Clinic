# پاسخ پروژه جلسه ۱۰۵ — Redis Client
require 'socket'

puts "=== Redis Client Project ==="

# ─── RESP ───
class RESP
  def self.encode_command(*args)
    parts = ["*#{args.length}\r\n"]
    args.each do |arg|
      str = arg.to_s
      parts << "$#{str.bytesize}\r\n#{str}\r\n"
    end
    parts.join
  end

  def self.decode(io)
    line = io.gets
    return nil if line.nil?

    type = line[0]
    data = line[1..-3]

    case type
    when "+" then data
    when "-" then raise "Redis error: #{data}"
    when ":" then data.to_i
    when "$"
      length = data.to_i
      return nil if length == -1
      content = io.read(length)
      io.read(2)  # \r\n
      content
    when "*"
      count = data.to_i
      return nil if count == -1
      count.times.map { decode(io) }
    else
      raise "Unknown RESP type: #{type}"
    end
  end
end

# ─── Redis Client ───
class RedisClient
  attr_reader :host, :port

  def initialize(host: "localhost", port: 6379)
    @host = host
    @port = port
    @socket = nil
  end

  def connect
    @socket = TCPSocket.new(@host, @port)
    pong = send_command("PING")
    raise "Connection failed" unless pong == "PONG"
    pong
  end

  def disconnect
    @socket&.close
    @socket = nil
  end

  def send_command(*args)
    raise "Not connected" unless @socket
    @socket.write(RESP.encode_command(*args))
    RESP.decode(@socket)
  end

  def get(key) = send_command("GET", key)
  def set(key, value) = send_command("SET", key, value)
  def del(*keys) = send_command("DEL", *keys)
  def exists(key) = send_command("EXISTS", key) == 1
  def incr(key) = send_command("INCR", key)
  def incrby(key, amount) = send_command("INCRBY", key, amount)
  def expire(key, seconds) = send_command("EXPIRE", key, seconds)
  def ttl(key) = send_command("TTL", key)
  def keys(pattern = "*") = send_command("KEYS", pattern)
  def flushall = send_command("FLUSHALL")
  def ping = send_command("PING")
end

# ─── Mock Redis Server ───
class MockRedisServer
  def initialize(port = 16379)
    @port = port
    @server = nil
    @data = {}
    @expires = {}
    @clients = []
    @thread = nil
  end

  def start
    @server = TCPServer.new(@port)
    puts "Mock Redis on port #{@port}"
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
      next unless line.start_with?("*")

      count = line[1..].to_i
      args = []
      count.times do
        header = client.gets
        length = header[1..].to_i
        value = client.read(length + 2)[0...length]
        args << value
      end

      check_expired(args[1]) if args.length > 1
      client.write(process_command(args))
    end
  rescue IOError, SystemCallError
    # client disconnected
  end

  def check_expired(key)
    return unless @expires[key]
    if Time.now > @expires[key]
      @data.delete(key)
      @expires.delete(key)
    end
  end

  def process_command(args)
    cmd = args[0].upcase
    case cmd
    when "PING" then "+PONG\r\n"
    when "GET"
      v = @data[args[1]]
      v = v.to_s if v.is_a?(Integer)
      v ? "$#{v.bytesize}\r\n#{v}\r\n" : "$-1\r\n"
    when "SET"
      @data[args[1]] = args[2]
      @expires.delete(args[1])
      "+OK\r\n"
    when "DEL"
      ":#{args[1..].count { |k| @data.delete(k) }}\r\n"
    when "EXISTS"
      @data.key?(args[1]) ? ":1\r\n" : ":0\r\n"
    when "INCR"
      @data[args[1]] = (@data[args[1]] || 0).to_i + 1
      ":#{@data[args[1]]}\r\n"
    when "INCRBY"
      @data[args[1]] = (@data[args[1]] || 0).to_i + args[2].to_i
      ":#{@data[args[1]]}\r\n"
    when "EXPIRE"
      @expires[args[1]] = Time.now + args[2].to_i
      "+OK\r\n"
    when "TTL"
      if @expires[args[1]]
        ":#{(@expires[args[1]] - Time.now).to_i}\r\n"
      else
        ":-1\r\n"
      end
    when "KEYS"
      pattern = (args[1] || "*").gsub("*", ".*")
      keys = @data.keys.select { |k| k =~ /\A#{pattern}\z/ }
      "*#{keys.length}\r\n" + keys.map { |k| "$#{k.bytesize}\r\n#{k}\r\n" }.join
    when "FLUSHALL"
      @data.clear
      @expires.clear
      "+OK\r\n"
    else
      "-ERR unknown command '#{cmd}'\r\n"
    end
  end

  def stop
    @server&.close
    @clients.each { |c| c.close rescue nil }
    @thread&.kill
  end
end

# ─── Demo ───
puts "\n--- Starting mock server ---"
server = MockRedisServer.new(16379)
server.start
sleep 0.3

puts "\n--- Connecting client ---"
client = RedisClient.new(port: 16379)
puts "PING: #{client.connect}"

puts "\n--- Basic commands ---"
client.set("name", "Alice")
puts "GET name: #{client.get("name")}"

client.set("age", "30")
puts "GET age: #{client.get("age")}"
puts "EXISTS name: #{client.exists("name")}"
puts "EXISTS missing: #{client.exists("missing")}"

puts "\n--- INCR ---"
client.set("counter", "0")
client.incr("counter")
client.incr("counter")
puts "INCR twice: #{client.get("counter")}"
client.incrby("counter", 10)
puts "INCRBY 10: #{client.get("counter")}"

puts "\n--- TTL/EXPIRE ---"
client.set("session", "abc123")
client.expire("session", 100)
puts "TTL session: #{client.ttl("session")}"

puts "\n--- KEYS ---"
puts "KEYS *: #{client.keys("*").inspect}"
puts "KEYS sess*: #{client.keys("sess*").inspect}"

puts "\n--- DEL ---"
client.set("temp", "data")
puts "DEL temp: #{client.del("temp")}"
puts "GET temp: #{client.get("temp").inspect}"

puts "\n--- FLUSHALL ---"
client.flushall
puts "KEYS after flush: #{client.keys("*").inspect}"

client.disconnect
server.stop

puts "\nPROJECT-COMPLETE"
