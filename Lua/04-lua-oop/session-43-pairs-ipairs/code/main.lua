-- جلسه ۴۳ — __pairs و __ipairs

print("=== basic __pairs ===")
local Range = {}
Range.__index = Range
function Range.new(start, stop, step)
  return setmetatable({start=start or 1, stop=stop or 10, step=step or 1}, Range)
end
Range.__pairs = function(self)
  local i = self.start
  return function(_, _)
    if i <= self.stop then
      local v = i
      i = i + self.step
      return v, v * v
    end
  end, self, nil
end
local r = Range.new(1, 5, 1)
for k, v in pairs(r) do
  print(k, v)
end

print("\n=== __ipairs ===")
local Matrix = {}
Matrix.__index = Matrix
function Matrix.new(rows, cols)
  local data = {}
  for i = 1, rows do
    data[i] = {}
    for j = 1, cols do data[i][j] = i * j end
  end
  return setmetatable({data=data, rows=rows, cols=cols}, Matrix)
end
Matrix.__pairs = function(self)
  local i = 0
  return function(_, _)
    i = i + 1
    if i <= self.rows then return i, self.data[i] end
  end, self, nil
end
local m = Matrix.new(3, 3)
for i, row in pairs(m) do
  print("row", i, ":", table.concat(row, ","))
end

print("\n=== custom iterator بدون metamethod ===")
local function range_iter(start, stop, step)
  step = step or 1
  return function(_, last)
    if last == nil then last = start - step end
    last = last + step
    if last <= stop then return last end
  end, nil, start - step
end
for i in range_iter(1, 10, 2) do
  print("iter:", i)
end

print("\n=== __pairs برای sparse table ===")
local Sparse = {}
Sparse.__index = Sparse
function Sparse.new() return setmetatable({_data = {}}, Sparse) end
function Sparse:set(k, v) self._data[k] = v end
Sparse.__pairs = function(self)
  local keys = {}
  for k in pairs(self._data) do table.insert(keys, k) end
  table.sort(keys)
  local i = 0
  return function(_, _)
    i = i + 1
    local k = keys[i]
    if k then return k, self._data[k] end
  end, self, nil
end
local s = Sparse.new()
s:set(10, "a"); s:set(2, "b"); s:set(5, "c")
for k, v in pairs(s) do
  print("sparse:", k, v)
end

print("\nSESSION43-OK")
