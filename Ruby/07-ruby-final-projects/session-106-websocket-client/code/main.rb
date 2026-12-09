# جلسه ۱۰۶ — کد دمو: WebSocket Client
require 'socket'
require 'securerandom'
require 'base64'
require 'openssl'
require 'uri'

puts "=== WebSocket Client ==="

# WebSocket Frame encoder/decoder
class WebSocketFrame
  OPCODES = {
    continuation: 0x0,
    text: 0x1,
    binary: 0x2,
    close: 0x8,
    ping: 0x9,
    pong: 0xA
  }.freeze

  def self.encode(payload, opcode: :text, masked: true)
    opcode_val = OPCODES[opcode]
    payload_bytes = payload.is_a?(String) ? payload.b : payload
    length = payload_bytes.bytesize

    # Build header
    header = []

    # First byte: FIN + RSV + opcode
    fin = 0x80  # FIN = 1
    header << (fin | opcode_val)

    # Second byte: MASK + payload length
    mask_bit = masked ? 0x80 : 0x00

    if length < 126
      header << (mask_bit | length)
    elsif length < 65536
      header << (mask_bit | 126)
      header += [length].pack("n").bytes  # 16-bit big-endian
    else
      header << (mask_bit | 127)
      header += [length].pack("Q>").bytes  # 64-bit big-endian
    end

    # Masking key (4 bytes) — required for client→server
    mask_key = masked ? SecureRandom.random_bytes(4).bytes : []
    header += mask_key

    # Mask payload if masked
    if masked
      masked_payload = payload_bytes.bytes.each_with_index.map do |byte, i|
        byte ^ mask_key[i % 4]
      end.pack("C*")
    else
      masked_payload = payload_bytes
    end

    (header.pack("C*") + masked_payload).b
  end

  def self.decode(io)
    # Read first 2 bytes
    header = io.read(2)
    return nil if header.nil? || header.bytesize < 2

    byte1, byte2 = header.bytes

    fin = (byte1 & 0x80) != 0
    opcode = byte1 & 0x0F
    masked = (byte2 & 0x80) != 0
    length = byte2 & 0x7F

    # Extended payload length
    case length
    when 126
      length = io.read(2).unpack("n").first
    when 127
      length = io.read(8).unpack("Q>").first
    end

    # Masking key
    mask_key = masked ? io.read(4).bytes : nil

    # Payload
    payload = io.read(length)
    return nil if payload.nil?

    # Unmask if needed
    if masked && mask_key
      payload = payload.bytes.each_with_index.map do |byte, i|
        byte ^ mask_key[i % 4]
      end.pack("C*")
    end

    {
      fin: fin,
      opcode: opcode,
      masked: masked,
      payload: payload,
      length: length
    }
  end

  def self.opcode_name(opcode)
    OPCODES.key(opcode) || "unknown(#{opcode})"
  end
end

# WebSocket Client
class WebSocketClient
  attr_reader :url, :socket

  def initialize(url)
    @url = url
    @socket = nil
    @connected = false
  end

  def connect
    uri = URI.parse(@url)
    host = uri.host
    port = uri.port || (uri.scheme == "wss" ? 443 : 80)
    path = uri.path.empty? ? "/" : uri.path
    path += "?#{uri.query}" if uri.query

    # TCP connection
    @socket = TCPSocket.new(host, port)

    # WebSocket handshake
    key = Base64.strict_encode64(SecureRandom.random_bytes(16))

    handshake = <<~HTTP
      GET #{path} HTTP/1.1\r
      Host: #{host}:#{port}\r
      Upgrade: websocket\r
      Connection: Upgrade\r
      Sec-WebSocket-Key: #{key}\r
      Sec-WebSocket-Version: 13\r
      \r
    HTTP

    @socket.write(handshake)

    # Read response headers
    response = ""
    while (line = @socket.gets)
      break if line == "\r\n"
      response << line
    end

    unless response.include?("101")
      raise "Handshake failed: #{response}"
    end

    @connected = true
    puts "Connected to #{@url}"
  end

  def send_message(message, opcode: :text)
    raise "Not connected" unless @connected
    frame = WebSocketFrame.encode(message, opcode: opcode, masked: true)
    @socket.write(frame)
  end

  def receive_message
    raise "Not connected" unless @connected
    frame = WebSocketFrame.decode(@socket)
    return nil if frame.nil?

    case frame[:opcode]
    when WebSocketFrame::OPCODES[:text]
      frame[:payload]
    when WebSocketFrame::OPCODES[:binary]
      frame[:payload]
    when WebSocketFrame::OPCODES[:ping]
      # Auto-respond with pong
      pong = WebSocketFrame.encode(frame[:payload], opcode: :pong, masked: true)
      @socket.write(pong)
      receive_message  # recursive — get next message
    when WebSocketFrame::OPCODES[:pong]
      :pong
    when WebSocketFrame::OPCODES[:close]
      @connected = false
      :closed
    else
      receive_message  # skip unknown
    end
  end

  def close
    return unless @connected
    close_frame = WebSocketFrame.encode("", opcode: :close, masked: true)
    @socket.write(close_frame)
    @connected = false
    @socket.close
  end

  def connected?
    @connected
  end
end

# Mock WebSocket Server
class MockWebSocketServer
  def initialize(port = 18080)
    @port = port
    @server = nil
    @clients = []
    @thread = nil
  end

  def start
    @server = TCPServer.new(@port)
    puts "Mock WebSocket server on port #{@port}"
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
    # Read HTTP handshake
    request = ""
    while (line = client.gets)
      break if line == "\r\n"
      request << line
    end

    # Send 101 response
    response = "HTTP/1.1 101 Switching Protocols\r\n" \
               "Upgrade: websocket\r\n" \
               "Connection: Upgrade\r\n" \
               "Sec-WebSocket-Accept: s3pPLMBiTxaQ9kYGzzhZRbK+xOo=\r\n" \
               "\r\n"
    client.write(response)

    # Echo loop
    loop do
      frame = WebSocketFrame.decode(client)
      break if frame.nil?

      case frame[:opcode]
      when WebSocketFrame::OPCODES[:text], WebSocketFrame::OPCODES[:binary]
        # Echo back (unmasked — server→client)
        echo = WebSocketFrame.encode(frame[:payload], opcode: frame[:opcode] == WebSocketFrame::OPCODES[:binary] ? :binary : :text, masked: false)
        client.write(echo)
      when WebSocketFrame::OPCODES[:ping]
        pong = WebSocketFrame.encode(frame[:payload], opcode: :pong, masked: false)
        client.write(pong)
      when WebSocketFrame::OPCODES[:close]
        client.write(WebSocketFrame.encode("", opcode: :close, masked: false))
        break
      end
    end
  rescue IOError, SystemCallError
    # client disconnected
  end

  def stop
    @server&.close
    @clients.each { |c| c.close rescue nil }
    @thread&.kill
  end
end

# Demo
puts "\n--- Starting mock server ---"
server = MockWebSocketServer.new(18080)
server.start
sleep 0.3

puts "\n--- Connecting client ---"
client = WebSocketClient.new("ws://localhost:18080/chat")
client.connect

puts "\n--- Sending messages ---"
client.send_message("Hello, WebSocket!")
puts "Sent: Hello, WebSocket!"

response = client.receive_message
puts "Received: #{response}"

client.send_message("How are you?")
response = client.receive_message
puts "Received: #{response}"

# Test ping
puts "\n--- Testing ping/pong ---"
ping_frame = WebSocketFrame.encode("ping-data", opcode: :ping, masked: true)
client.socket.write(ping_frame)
# Server should respond with pong, client auto-handles
response = client.receive_message
puts "After ping: #{response.inspect}"

client.close
server.stop

puts "\nWEBSOCKET CLIENT OK"
