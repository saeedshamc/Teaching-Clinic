# پاسخ پروژه جلسه ۹۸ — IRC Bot
require 'socket'
require 'time'
require 'json'
require 'fileutils'
require 'tmpdir'
require 'timeout'

puts "=== IRC Bot Project ==="

# ─── IRC Message Parser ───
class IRCMessage
  attr_reader :prefix, :command, :params, :trailing, :raw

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

    if rest.start_with?(":")
      space_idx = rest.index(" ")
      @prefix = rest[1...space_idx]
      rest = rest[(space_idx + 1)..]
    end

    space_idx = rest.index(" ")
    if space_idx
      @command = rest[0...space_idx]
      rest = rest[(space_idx + 1)..]
    else
      @command = rest
      rest = ""
    end

    if rest.include?(" :")
      idx = rest.index(" :")
      @params = rest[0...idx].split(" ")
      @trailing = rest[(idx + 2)..]
    else
      @params = rest.split(" ") unless rest.empty?
    end
  end

  def sender
    @prefix&.split("!")&.first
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

# ─── IRC Bot ───
class IRCBot
  attr_reader :nick, :server, :port, :channels

  def initialize(nick:, server:, port: 6667, channels: [], log_file: nil)
    @nick = nick
    @server = server
    @port = port
    @channels = channels
    @log_file = log_file
    @socket = nil
    @running = false
    @handlers = Hash.new { |h, k| h[k] = [] }
    @rate_limits = Hash.new { |h, k| h[k] = [] }
  end

  def on(event, &block)
    @handlers[event] << block
  end

  def connect
    @socket = TCPSocket.new(@server, @port)
    @running = true
    send_raw("NICK #{@nick}")
    send_raw("USER #{@nick} 0 * :#{@nick}")

    loop do
      line = @socket.gets
      break if line.nil?
      msg = IRCMessage.new(line)
      log(msg)
      if msg.command == "001"
        puts "Connected as #{@nick}"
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
      log(msg)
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

    @handlers[msg.command].each { |h| h.call(msg) }
    @handlers[:any].each { |h| h.call(msg) }
  end

  def handle_privmsg(msg)
    return unless msg.message
    text = msg.message.strip
    return unless text.start_with?("!")

    parts = text.split(" ")
    cmd = parts[0][1..].downcase
    args = parts[1..]

    handle_command(msg.sender, msg.channel, cmd, args)
  end

  def handle_command(sender, channel, cmd, args)
    # Rate limiting
    if rate_limited?(sender, cmd)
      send_message(channel, "Slow down!")
      return
    end

    case cmd
    when "help"
      send_message(channel, "Commands: !help !ping !time !echo <msg> !roll [sides] !userinfo")
    when "ping"
      send_message(channel, "Pong!")
    when "time"
      send_message(channel, "Server time: #{Time.now}")
    when "echo"
      send_message(channel, args.join(" "))
    when "roll"
      sides = args.first&.to_i || 6
      result = rand(1..sides)
      send_message(channel, "#{sender} rolled #{result} (1-#{sides})")
    when "userinfo"
      send_message(channel, "#{sender} — host: #{channel}")
    when "quit"
      send_message(channel, "Bot shutting down...")
      stop
    else
      send_message(channel, "Unknown command: !#{cmd}")
    end
  end

  def rate_limited?(sender, command, limit = 5, window = 60)
    now = Time.now
    key = [sender, command]
    @rate_limits[key].reject! { |t| now - t > window }
    return true if @rate_limits[key].length >= limit
    @rate_limits[key] << now
    false
  end

  def log(msg)
    return unless @log_file
    File.open(@log_file, "a") { |f| f.puts "[#{Time.now}] #{msg.raw}" }
  end

  def stop
    @running = false
    @socket.close if @socket
  end
end

# ─── Mock IRC Server ───
class MockIRCServer
  def initialize(port = 16667)
    @port = port
    @server = nil
    @clients = []
    @thread = nil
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
    client.puts ":server 001 bot :Welcome"

    loop do
      line = client.gets
      break if line.nil?
      puts "  [mock] #{line.strip}"

      case line
      when /^JOIN/
        channel = line.split[1]
        client.puts ":bot!bot@localhost JOIN #{channel}"
      when /^PRIVMSG/
        parts = line.split(" :", 2)
        target = parts[0].split[1]
        msg = parts[1]
        client.puts ":bot!bot@localhost PRIVMSG #{target} :Echo: #{msg}"
      when /^PING/
        client.puts ":server PONG :#{line.split(':').last}"
      end
    end
  end

  def stop
    @server.close if @server
    @clients.each { |c| c.close rescue nil }
    @thread&.kill
  end
end

# ─── Demo ───
puts "\n--- Starting mock server ---"
server = MockIRCServer.new(16667)
server.start
sleep 0.5

puts "\n--- Connecting bot ---"
Dir.mktmpdir do |dir|
  log_file = File.join(dir, "irc.log")
  bot = IRCBot.new(
    nick: "TestBot",
    server: "localhost",
    port: 16667,
    channels: ["#test"],
    log_file: log_file
  )

  bot.on("PRIVMSG") do |msg|
    puts "  [bot] PRIVMSG from #{msg.sender}: #{msg.message}"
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
    bot.send_message("#test", "!roll 20")
    sleep 0.5
    bot.stop
  end

  begin
    Timeout.timeout(5) { bot.run }
  rescue Timeout::Error
    bot.stop
  end

  puts "\n--- Log file ---"
  if File.exist?(log_file)
    puts File.read(log_file)
  else
    puts "No log file"
  end
end

server.stop

puts "\nPROJECT-COMPLETE"
