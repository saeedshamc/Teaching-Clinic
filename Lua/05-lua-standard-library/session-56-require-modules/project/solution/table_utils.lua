local function map(t, fn)
  local r = {}
  for i, v in ipairs(t) do r[i] = fn(v) end
  return r
end
local function filter(t, fn)
  local r = {}
  for _, v in ipairs(t) do
    if fn(v) then table.insert(r, v) end
  end
  return r
end
local function reduce(t, fn, init)
  local acc = init
  for _, v in ipairs(t) do acc = fn(acc, v) end
  return acc
end
local function keys(t)
  local r = {}
  for k in pairs(t) do table.insert(r, k) end
  return r
end
local function values(t)
  local r = {}
  for _, v in pairs(t) do table.insert(r, v) end
  return r
end

local M = {map=map, filter=filter, reduce=reduce, keys=keys, values=values}
return M
