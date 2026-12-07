-- sort_lib.lua — Sort Library
local SortLib = {}

function SortLib.sortBy(data, key, descending)
  local copy = {}
  for i, v in ipairs(data) do copy[i] = v end
  table.sort(copy, function(a, b)
    if descending then return a[key] > b[key] end
    return a[key] < b[key]
  end)
  return copy
end

function SortLib.sortByMultiple(data, keys)
  -- keys: {"score", "age"} — first key primary
  local copy = {}
  for i, v in ipairs(data) do copy[i] = v; copy[i]._sortIndex = i end
  table.sort(copy, function(a, b)
    for _, key in ipairs(keys) do
      local descending = key:sub(1,1) == "-"
      local actualKey = descending and key:sub(2) or key
      local av, bv = a[actualKey], b[actualKey]
      if av ~= bv then
        if descending then return av > bv end
        return av < bv
      end
    end
    return a._sortIndex < b._sortIndex
  end)
  for _, v in ipairs(copy) do v._sortIndex = nil end
  return copy
end

function SortLib.stableSort(data, comparator)
  local copy = {}
  for i, v in ipairs(data) do copy[i] = v; copy[i]._index = i end
  table.sort(copy, function(a, b)
    local result = comparator(a, b)
    if result == nil then return a._index < b._index end
    return result
  end)
  for _, v in ipairs(copy) do v._index = nil end
  return copy
end

function SortLib.topN(data, n, comparator)
  comparator = comparator or function(a, b) return a < b end
  local heap = {}
  for i = 1, math.min(n, #data) do heap[i] = data[i] end
  -- simple approach: sort all, take first n
  local copy = {}
  for i, v in ipairs(data) do copy[i] = v end
  table.sort(copy, comparator)
  local result = {}
  for i = 1, math.min(n, #copy) do result[i] = copy[i] end
  return result
end

return SortLib
