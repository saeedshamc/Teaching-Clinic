# جلسه ۹۸ — کد دمو: IRC Bot
require 'socket'
require 'time'
require 'timeout'

puts "=== IRC Bot Demo ==="

# IRC Message Parser
class IRCMessage
  attr_reader :prefix, :command, :params, :trailing

  def initialize(raw)
    @raw = raw.strip
    @prefix = nil
    @command = nil
    @params = []
    @trailing = nil
    parse
  end

  def parse
    rest = @raw

    # Prefix: :nick!user@host
    if rest.start_with?(":")
      space_idx = rest.index(" ")
      @prefix = rest[1...space_idx]
      rest = rest[(space_idx + 1)..]
    end

    # Command
    space_idx = rest.index(" ")
    if space_idx
      @command = rest[0...space_idx]
      rest = rest[(space_idx + 1)..]
    else
      @command = rest
      rest = ""
    end

    # Trailing parameter: :message
    if rest.include?(" :")
      idx = rest.index(" :")
      @params = rest[0...idx].split(" ")
      @trailing = rest[(idx + 2)..]
    else
      @params = rest.split(" ") unless rest.empty?
    end
  end

  def sender
    return nil unless @prefix
    @prefix.split("!").first
  end

  def channel
    @params.first
  end

  def message
    @trailing
  end

  def to_s
    "#{@command} #{sender} #{channel} #{message}"
  end
end

# IRC Bot
class IRCBot
  attr_reader :nick, :server, :port, :channels

  def initialize(nick:, server:, port: 6667, channels: [])
    @nick = nick
    @server = server
    @port = port
    @channels = channels
    @socket = nil
    @running = false
    @handlers = {}
  end

  def on(event, &block)
    @handlers[event] = block
  end

  def connect
    @socket = TCPSocket.new(@server, @port)
    @running = true
    send_raw("NICK #{@nick}")
    send_raw("USER #{@nick} 0 * :#{@nick}")

    # Wait for 001 (welcome)
    loop do
      line = @socket.gets
      break if line.nil?
      msg = IRCMessage.new(line)
      puts "  ← #{msg}"
      if msg.command == "001"
        puts "  Connected as #{@nick}"
        break
      end
    end

    @channels.each { |ch| join(ch) }
  end

  def join(channel)
    send_raw("JOIN #{channel}")
  end

  def part(channel)
    send_raw("PART #{channel}")
  end

  def send_message(channel, text)
    send_raw("PRIVMSG #{channel} :#{text}")
  end

  def send_raw(line)
    puts "  → #{line}"
    @socket.puts(line) if @socket
  end

  def run
    @running = true
    while @running
      line = begin
        @socket.gets
      rescue IOError, SystemCallError
        break
      end
      break if line.nil?

      msg = IRCMessage.new(line)
      handle_message(msg)
    end
  end

  def handle_message(msg)
    case msg.command
    when "PING"
      send_raw("PONG :#{msg.trailing}")
    when "PRIVMSG"
      handle_privmsg(msg)
    when "JOIN"
      puts "#{msg.sender} joined #{msg.params.first}"
    when "PART"
      puts "#{msg.sender} left #{msg.params.first}"
    when "NOTICE"
      puts "Notice: #{msg.message}"
    end

    @handlers[msg.command]&.call(msg)
    @handlers[:any]&.call(msg)
  end

  def handle_privmsg(msg)
    return unless msg.message

    text = msg.message.strip
    sender = msg.sender
    channel = msg.channel

    # Commands
    if text.start_with?("!")
      handle_command(sender, channel, text)
    end
  end

  def handle_command(sender, channel, text)
    parts = text.split(" ")
    cmd = parts[0][1..].downcase
    args = parts[1..]

    case cmd
    when "help"
      send_message(channel, "Commands: !help !ping !time !echo <msg>")
    when "ping"
      send_message(channel, "Pong!")
    when "time"
      send_message(channel, "Server time: #{Time.now}")
    when "echo"
      send_message(channel, args.join(" "))
    when "quit"
      send_message(channel, "Bot shutting down...")
      stop
    else
      send_message(channel, "Unknown command: !#{cmd}")
    end
  end

  def stop
    @running = false
    @socket.close if @socket
  end
end

# Mock IRC Server for testing
class MockIRCServer
  def initialize(port = 16667)
    @port = port
    @server = nil
    @clients = []
  end

  def start
    @server = TCPServer.new(@port)
    puts "Mock IRC server on port #{@port}"
    @thread = Thread.new { accept_loop }
    @thread
  end

  def accept_loop
    loop do
      client = @server.accept
      @clients << client
      Thread.new { handle_client(client) }
    end
  end

  def handle_client(client)
    # Send welcome
    client.puts ":server 001 bot :Welcome"

    loop do
      line = client.gets
      break if line.nil?
      puts "  [mock] #{line.strip}"

      case line
      when /^NICK/
        # already sent 001
      when /^JOIN/
        channel = line.split[1]
        client.puts ":bot!bot@localhost JOIN #{channel}"
      when /^PRIVMSG/
        # Echo back
        parts = line.split(" :", 2)
        target = parts[0].split[1]
        msg = parts[1]
        client.puts ":bot!bot@localhost PRIVMSG #{target} :Echo: #{msg}"
      end
    end
  end

  def stop
    @server.close if @server
    @clients.each(&:close) rescue nil
  end
end

# Demo with mock server
puts "\n--- Starting mock server ---"
server = MockIRCServer.new(16667)
server.start
sleep 0.5

puts "\n--- Connecting bot ---"
bot = IRCBot.new(nick: "TestBot", server: "localhost", port: 16667, channels: ["#test"])

bot.on("PRIVMSG") do |msg|
  puts "  [bot] PRIVMSG from #{msg.sender}: #{msg.message}"
end

bot.on("JOIN") do |msg|
  puts "  [bot] JOIN event"
end

bot.on(:any) do |msg|
  # Log all messages
end

bot.connect

Thread.new do
  sleep 0.3
  bot.send_message("#test", "Hello from bot!")
  bot.send_message("#test", "!help")
  bot.send_message("#test", "!ping")
  sleep 0.5
  bot.stop
end

begin
  Timeout.timeout(5) { bot.run }
rescue Timeout::Error
  bot.stop
end

puts "\nIRC BOT DEMO OK"
