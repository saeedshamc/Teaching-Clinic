# پاسخ پروژه جلسه ۱۰۶ — WebSocket Client
require 'socket'
require 'securerandom'
require 'base64'
require 'openssl'
require 'uri'

puts "=== WebSocket Client Project ==="

# ─── WebSocket Frame ───
class WebSocketFrame
  OPCODES = {
    continuation: 0x0, text: 0x1, binary: 0x2,
    close: 0x8, ping: 0x9, pong: 0xA
  }.freeze

  def self.encode(payload, opcode: :text, masked: true)
    opcode_val = OPCODES[opcode]
    payload_bytes = payload.is_a?(String) ? payload.b : payload
    length = payload_bytes.bytesize

    header = [(0x80 | opcode_val)]
    mask_bit = masked ? 0x80 : 0x00

    if length < 126
      header << (mask_bit | length)
    elsif length < 65536
      header << (mask_bit | 126)
      header += [length].pack("n").bytes
    else
      header << (mask_bit | 127)
      header += [length].pack("Q>").bytes
    end

    mask_key = masked ? SecureRandom.random_bytes(4).bytes : []
    header += mask_key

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
    header = io.read(2)
    return nil if header.nil? || header.bytesize < 2

    byte1, byte2 = header.bytes
    fin = (byte1 & 0x80) != 0
    opcode = byte1 & 0x0F
    masked = (byte2 & 0x80) != 0
    length = byte2 & 0x7F

    case length
    when 126 then length = io.read(2).unpack("n").first
    when 127 then length = io.read(8).unpack("Q>").first
    end

    mask_key = masked ? io.read(4).bytes : nil
    payload = io.read(length)
    return nil if payload.nil?

    if masked && mask_key
      payload = payload.bytes.each_with_index.map do |byte, i|
        byte ^ mask_key[i % 4]
      end.pack("C*")
    end

    { fin: fin, opcode: opcode, masked: masked, payload: payload, length: length }
  end
end

# ─── WebSocket Client ───
class WebSocketClient
  attr_reader :url, :socket

  def initialize(url)
    @url = url
    @socket = nil
    @connected = false
    @message_queue = []
  end

  def connect
    uri = URI.parse(@url)
    host = uri.host
    port = uri.port || (uri.scheme == "wss" ? 443 : 80)
    path = uri.path.empty? ? "/" : uri.path
    path += "?#{uri.query}" if uri.query

    @socket = TCPSocket.new(host, port)

    key = Base64.strict_encode64(SecureRandom.random_bytes(16))
    handshake = "GET #{path} HTTP/1.1\r\n" \
                "Host: #{host}:#{port}\r\n" \
                "Upgrade: websocket\r\n" \
                "Connection: Upgrade\r\n" \
                "Sec-WebSocket-Key: #{key}\r\n" \
                "Sec-WebSocket-Version: 13\r\n\r\n"
    @socket.write(handshake)

    response = ""
    while (line = @socket.gets)
      break if line == "\r\n"
      response << line
    end

    raise "Handshake failed" unless response.include?("101")
    @connected = true

    # Flush queued messages
    flush_queue
  end

  def send_message(message, opcode: :text)
    if connected?
      @socket.write(WebSocketFrame.encode(message, opcode: opcode, masked: true))
    else
      @message_queue << [message, opcode]
    end
  end

  def send_binary(data)
    send_message(data, opcode: :binary)
  end

  def receive_message
    raise "Not connected" unless @connected
    frame = WebSocketFrame.decode(@socket)
    return nil if frame.nil?

    case frame[:opcode]
    when WebSocketFrame::OPCODES[:text], WebSocketFrame::OPCODES[:binary]
      frame[:payload]
    when WebSocketFrame::OPCODES[:ping]
      @socket.write(WebSocketFrame.encode(frame[:payload], opcode: :pong, masked: true))
      receive_message
    when WebSocketFrame::OPCODES[:pong]
      :pong
    when WebSocketFrame::OPCODES[:close]
      @connected = false
      :closed
    else
      receive_message
    end
  end

  def close
    return unless @connected
    @socket.write(WebSocketFrame.encode("", opcode: :close, masked: true))
    @connected = false
    @socket.close
  end

  def connected?
    @connected
  end

  private

  def flush_queue
    @message_queue.each do |msg, opcode|
      @socket.write(WebSocketFrame.encode(msg, opcode: opcode, masked: true))
    end
    @message_queue.clear
  end
end

# ─── Mock WebSocket Server ───
class MockWebSocketServer
  def initialize(port = 18080)
    @port = port
    @server = nil
    @clients = []
    @thread = nil
  end

  def start
    @server = TCPServer.new(@port)
    puts "Mock WebSocket on port #{@port}"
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
  end

  def handle_client(client)
    request = ""
    while (line = client.gets)
      break if line == "\r\n"
      request << line
    end

    response = "HTTP/1.1 101 Switching Protocols\r\n" \
               "Upgrade: websocket\r\n" \
               "Connection: Upgrade\r\n" \
               "Sec-WebSocket-Accept: s3pPLMBiTxaQ9kYGzzhZRbK+xOo=\r\n\r\n"
    client.write(response)

    loop do
      frame = WebSocketFrame.decode(client)
      break if frame.nil?

      case frame[:opcode]
      when WebSocketFrame::OPCODES[:text], WebSocketFrame::OPCODES[:binary]
        opcode = frame[:opcode] == WebSocketFrame::OPCODES[:binary] ? :binary : :text
        client.write(WebSocketFrame.encode(frame[:payload], opcode: opcode, masked: false))
      when WebSocketFrame::OPCODES[:ping]
        client.write(WebSocketFrame.encode(frame[:payload], opcode: :pong, masked: false))
      when WebSocketFrame::OPCODES[:close]
        client.write(WebSocketFrame.encode("", opcode: :close, masked: false))
        break
      end
    end
  rescue IOError, SystemCallError
  end

  def stop
    @server&.close
    @clients.each { |c| c.close rescue nil }
    @thread&.kill
  end
end

# ─── Demo ───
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
puts "Received: #{client.receive_message}"

client.send_message("Test binary", opcode: :binary)
puts "Received binary: #{client.receive_message}"

puts "\n--- Testing ping ---"
client.socket.write(WebSocketFrame.encode("ping", opcode: :ping, masked: true))
result = client.receive_message
puts "After ping: #{result.inspect}"

puts "\n--- Queue test ---"
client.close
client2 = WebSocketClient.new("ws://localhost:18080/chat")
client2.send_message("queued message")  # queued before connect
client2.connect
puts "Received queued: #{client2.receive_message}"

client2.close
server.stop

puts "\nPROJECT-COMPLETE"
