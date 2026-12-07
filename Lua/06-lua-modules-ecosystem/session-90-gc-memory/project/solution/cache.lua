-- cache.lua — Memory-Efficient Cache با Weak Tables
local Cache = {}
Cache.__index = Cache

function Cache.new(maxSize)
  return setmetatable({
    data = setmetatable({}, {__mode = "v"}),  -- weak values
    access = {},  -- access order for LRU
    maxSize = maxSize or 1000,
    hits = 0,
    misses = 0,
  }, Cache)
end

function Cache:get(key)
  local value = self.data[key]
  if value ~= nil then
    self.hits = self.hits + 1
    -- update access order
    self.access[key] = os.clock()
    return value
  else
    self.misses = self.misses + 1
    return nil
  end
end

function Cache:set(key, value, ttl)
  -- evict if full
  if self:size() >= self.maxSize then
    self:evict()
  end
  
  self.data[key] = value
  self.access[key] = os.clock()
  
  -- ttl: store expiry
  if ttl then
    self.data[key .. "_expiry"] = os.clock() + ttl
  end
end

function Cache:evict()
  -- find oldest accessed
  local oldestKey, oldestTime = nil, math.huge
  for key, time in pairs(self.access) do
    if time < oldestTime then
      oldestTime = time
      oldestKey = key
    end
  end
  if oldestKey then
    self.data[oldestKey] = nil
    self.access[oldestKey] = nil
  end
end

function Cache:clear()
  self.data = setmetatable({}, {__mode = "v"})
  self.access = {}
end

function Cache:size()
  local count = 0
  for _ in pairs(self.data) do count = count + 1 end
  return count
end

function Cache:stats()
  local total = self.hits + self.misses
  return {
    size = self:size(),
    hits = self.hits,
    misses = self.misses,
    hitRate = total > 0 and (self.hits / total * 100) or 0,
    memory = collectgarbage("count"),
  }
end

return Cache
