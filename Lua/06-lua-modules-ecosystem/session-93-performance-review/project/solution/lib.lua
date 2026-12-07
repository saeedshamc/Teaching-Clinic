-- lib.lua — Optimized Data Structures
local Lib = {}

-- === Optimized List ===
local List = {}
List.__index = List

function List.new(capacity)
  return setmetatable({
    data = capacity and table.create and table.create(capacity) or {},
    size = 0,
    _insert = table.insert,
    _remove = table.remove,
  }, List)
end

function List:push(value)
  self.size = self.size + 1
  self.data[self.size] = value
end

function List:pop()
  if self.size == 0 then return nil end
  local v = self.data[self.size]
  self.data[self.size] = nil
  self.size = self.size - 1
  return v
end

function List:get(i) return self.data[i] end
function List:set(i, v) self.data[i] = v end
function List:len() return self.size end
function List:isEmpty() return self.size == 0 end

function List:iter()
  local i = 0
  return function()
    i = i + 1
    if i <= self.size then return self.data[i] end
  end
end

Lib.List = List

-- === Optimized Map ===
local Map = {}
Map.__index = Map

function Map.new()
  return setmetatable({
    data = {},
    size = 0,
  }, Map)
end

function Map:set(key, value)
  if self.data[key] == nil then self.size = self.size + 1 end
  self.data[key] = value
end

function Map:get(key) return self.data[key] end
function Map:has(key) return self.data[key] ~= nil end
function Map:delete(key)
  if self.data[key] ~= nil then
    self.data[key] = nil
    self.size = self.size - 1
  end
end
function Map:count() return self.size end

function Map:iter()
  return pairs(self.data)
end

Lib.Map = Map

-- === Memoization ===
function Lib.memoize(fn)
  local cache = setmetatable({}, {__mode = "v"})
  return function(...)
    local key = table.concat({...}, "\1")
    if cache[key] ~= nil then return cache[key] end
    local result = fn(...)
    cache[key] = result
    return result
  end
end

-- === Object Pool ===
local Pool = {}
Pool.__index = Pool

function Pool.new(createFn, resetFn)
  return setmetatable({
    pool = {},
    createFn = createFn,
    resetFn = resetFn or function() end,
    _insert = table.insert,
    _remove = table.remove,
  }, Pool)
end

function Pool:get(...)
  local obj = self._remove(self.pool)
  if obj then
    self.resetFn(obj, ...)
    return obj
  end
  return self.createFn(...)
end

function Pool:release(obj)
  self.resetFn(obj)
  self._insert(self.pool, obj)
end

function Pool:size() return #self.pool end
Lib.Pool = Pool

return Lib
