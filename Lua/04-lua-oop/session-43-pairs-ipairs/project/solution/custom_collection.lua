local Collection = {}
Collection.__index = Collection

function Collection.new(items)
  return setmetatable({_items = items or {}}, Collection)
end

Collection.__len = function(self) return #self._items end

Collection.__pairs = function(self)
  local i = 0
  return function(_, _)
    i = i + 1
    if i <= #self._items then
      return i, self._items[i]
    end
  end, self, nil
end

function Collection:map(fn)
  local r = {}
  for i, v in ipairs(self._items) do r[i] = fn(v) end
  return Collection.new(r)
end

function Collection:filter(fn)
  local r = {}
  for _, v in ipairs(self._items) do
    if fn(v) then table.insert(r, v) end
  end
  return Collection.new(r)
end

-- تست
local c = Collection.new({1, 2, 3, 4, 5})
print("size:", #c)
print("all:")
for i, v in pairs(c) do print(" ", i, v) end
local doubled = c:map(function(x) return x * 2 end)
print("doubled:")
for _, v in pairs(doubled) do print(" ", v) end
local evens = c:filter(function(x) return x % 2 == 0 end)
print("evens:")
for _, v in pairs(evens) do print(" ", v) end
print("DONE")
