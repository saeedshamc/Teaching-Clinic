# پاسخ تمرین‌های جلسه ۱۰۶

## آسان

### ۱
```ruby
def send_binary(data)
  frame = WebSocketFrame.encode(data, opcode: :binary, masked: true)
  @socket.write(frame)
end
```

### ۲
```ruby
def receive_fragmented
  fragments = []
  loop do
    frame = WebSocketFrame.decode(@socket)
    fragments << frame[:payload]
    break if frame[:fin]
  end
  fragments.join
end
```

## متوسط

### ۳
```ruby
def connect_with_retry(max_retries = 3)
  retries = 0
  begin
    connect
  rescue => e
    retries += 1
    raise if retries > max_retries
    sleep(2 ** retries)
    retry
  end
end
```

### ۴
```ruby
def send_or_queue(message)
  if connected?
    send_message(message)
  else
    @queue ||= []
    @queue << message
  end
end
```

## سخت

### ۵
```ruby
# In handshake
handshake += "Sec-WebSocket-Protocol: chat, superchat\r\n"
```

### ۶
```ruby
require 'openssl'
ctx = OpenSSL::SSL::SSLContext.new
ctx.verify_mode = OpenSSL::SSL::VERIFY_PEER
ssl = OpenSSL::SSL::SSLSocket.new(@socket, ctx)
ssl.hostname = host
ssl.connect
@socket = ssl
```
