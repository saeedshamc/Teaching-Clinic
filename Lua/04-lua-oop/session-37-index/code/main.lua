-- جلسه ۳۷ — __index

print("=== __index as table ===")
local defaults = {color = "blue", size = "M"}
local mt = {__index = defaults}
local product = setmetatable({name = "shirt"}, mt)
print("product.name:", product.name)
print("product.color:", product.color)  -- from defaults
print("product.size:", product.size)

print("\n=== __index as function ===")
local function log_access(self, key)
  print("  -> access:", key)
  return self._data[key]
end
local mt2 = {__index = log_access}
local obj = setmetatable({_data = {x = 10, y = 20}}, mt2)
print("obj.x:", obj.x)
print("obj.y:", obj.y)

print("\n=== chained __index (proto chain) ===")
local grandparent = {greet = function() return "grandparent" end}
local parent = setmetatable({}, {__index = grandparent})
local child = setmetatable({}, {__index = parent})
print("child.greet():", child.greet())

print("\n=== __index برای default nested ===")
local config_mt = {__index = function(self, key)
  if key == "debug" then return true end
  return nil
end}
local config = setmetatable({}, config_mt)
print("config.debug:", config.debug)
print("config.missing:", config.missing)

print("\n=== rawget bypass ===")
local t = setmetatable({}, {__index = function() return "intercepted" end})
print("t.anything:", t.anything)
print("rawget(t, 'anything'):", rawget(t, "anything"))

print("\nSESSION37-OK")
