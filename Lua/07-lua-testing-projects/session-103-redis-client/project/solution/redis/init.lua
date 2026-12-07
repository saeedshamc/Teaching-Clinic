-- redis/init.lua — Redis client
local Redis = {}
Redis.__index = Redis

local Protocol = require("redis.protocol")
local Connection = require("redis.connection")

function Redis.new(opts)
  opts = opts or {}
  return setmetatable({
    host = opts.host or "localhost",
    port = opts.port or 6379,
    password = opts.password,
    db = opts.db or 0,
    connection = nil,
    connected = false,
  }, Redis)
end

function Redis:connect()
  self.connection = Connection.new({
    host = self.host,
    port = self.port,
  })
  self.connection:connect()
  
  if self.password then
    self.connection:sendCommand("AUTH", self.password)
  end
  if self.db > 0 then
    self.connection:sendCommand("SELECT", self.db)
  end
  
  self.connected = true
  return self
end

function Redis:disconnect()
  if self.connection then
    self.connection:close()
    self.connection = nil
  end
  self.connected = false
end

-- === Core ===
function Redis:command(...)
  if not self.connected then
    error("Not connected")
  end
  local args = {...}
  return self.connection:sendCommand(table.unpack(args))
end

-- === String ===
function Redis:set(key, value, ...)
  local args = {"SET", key, value}
  for _, opt in ipairs({...}) do table.insert(args, opt) end
  return self:command(table.unpack(args))
end

function Redis:get(key)
  return self:command("GET", key)
end

function Redis:del(...)
  return self:command("DEL", ...)
end

function Redis:exists(key)
  return self:command("EXISTS", key)
end

function Redis:incr(key)
  return self:command("INCR", key)
end

function Redis:expire(key, seconds)
  return self:command("EXPIRE", key, seconds)
end

function Redis:ttl(key)
  return self:command("TTL", key)
end

function Redis:ping()
  return self:command("PING")
end

-- === Hash ===
function Redis:hset(key, field, value)
  return self:command("HSET", key, field, value)
end

function Redis:hget(key, field)
  return self:command("HGET", key, field)
end

function Redis:hgetall(key)
  local result = self:command("HGETALL", key)
  local hash = {}
  for i = 1, #result, 2 do
    hash[result[i]] = result[i+1]
  end
  return hash
end

function Redis:hlen(key)
  return self:command("HLEN", key)
end

-- === List ===
function Redis:rpush(key, ...)
  return self:command("RPUSH", key, ...)
end

function Redis:lpush(key, ...)
  return self:command("LPUSH", key, ...)
end

function Redis:lrange(key, start, stop)
  return self:command("LRANGE", key, start, stop)
end

function Redis:llen(key)
  return self:command("LLEN", key)
end

-- === Keys ===
function Redis:keys(pattern)
  return self:command("KEYS", pattern)
end

function Redis:type(key)
  return self:command("TYPE", key)
end

return Redis
