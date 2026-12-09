# پاسخ تمرین‌های جلسه ۱۰۵

## آسان

### ۱
```ruby
def rpush(key, *values)
  send_command("RPUSH", key, *values)
end

def lrange(key, start, stop)
  send_command("LRANGE", key, start, stop)
end
```

### ۲
```ruby
def hset(key, field, value)
  send_command("HSET", key, field, value)
end

def hget(key, field)
  send_command("HGET", key, field)
end
```

## متوسط

### ۳
```ruby
# In mock server
@expires = {}

def process_command(args)
  when "EXPIRE"
    @expires[args[1]] = Time.now + args[2].to_i
    "+OK\r\n"
  when "TTL"
    if @expires[args[1]]
      ttl = (@expires[args[1]] - Time.now).to_i
      ":#{ttl}\r\n"
    else
      ":-1\r\n"
    end
end
```

### ۴
```ruby
def select(db)
  send_command("SELECT", db)
end
```

## سخت

### ۵
```ruby
def subscribe(channel, &block)
  sub_socket = TCPSocket.new(@host, @port)
  sub_socket.write(RESP.encode_command("SUBSCRIBE", channel))
  loop do
    msg = RESP.decode(sub_socket)
    block.call(msg) if msg
  end
end
```

### ۶
```ruby
class RedisPool
  def initialize(size = 5)
    @pool = []
    size.times { @pool << RedisClient.new }
  end

  def with_client
    client = @pool.pop || RedisClient.new
    yield client
  ensure
    @pool << client
  end
end
```
