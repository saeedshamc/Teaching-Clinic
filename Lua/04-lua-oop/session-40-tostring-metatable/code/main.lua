-- جلسه ۴۰ — __tostring و __metatable

print("=== __tostring basic ===")
local Vec = {}
Vec.__index = Vec
function Vec.new(x, y) return setmetatable({x=x, y=y}, Vec) end
Vec.__tostring = function(self)
  return "Vec(" .. self.x .. ", " .. self.y .. ")"
end
local v = Vec.new(3, 4)
print(v)
print(tostring(v))
print("concat:", "point is " .. tostring(v))

print("\n=== __tostring با type info ===")
local Account = {}
Account.__index = Account
function Account.new(id, balance)
  return setmetatable({id=id, balance=balance}, Account)
end
Account.__tostring = function(self)
  return string.format("Account#%d balance=%.2f", self.id, self.balance)
end
local acc = Account.new(1, 1500.50)
print(acc)

print("\n=== __tostring برای debug ===")
local function makeDebug(tbl, name)
  return setmetatable(tbl, {
    __tostring = function(self)
      local parts = {name or "table", "{"}
      for k, v in pairs(self) do
        table.insert(parts, tostring(k) .. "=" .. tostring(v) .. ",")
      end
      table.insert(parts, "}")
      return table.concat(parts, " ")
    end
  })
end
local data = makeDebug({a=1, b=2, c=3}, "data")
print(data)

print("\n=== __metatable protection ===")
local secret_mt = {
  __index = function() return "hidden" end,
  __metatable = "You cannot see the metatable!"
}
local obj = setmetatable({}, secret_mt)
print("obj.anything:", obj.anything)
print("getmetatable:", getmetatable(obj))
print("rawget metatable:", debug.getmetatable(obj))

print("\n=== __metatable = false ===")
local locked = setmetatable({}, {__metatable = false})
print("getmetatable(locked):", getmetatable(locked))

print("\n=== __tostring برای error ===")
local Err = {}
Err.__index = Err
function Err.new(msg, code)
  return setmetatable({message=msg, code=code or 1}, Err)
end
Err.__tostring = function(self)
  return "Error[" .. self.code .. "]: " .. self.message
end
local e = Err.new("something failed", 500)
print(e)
local ok, err = pcall(function() error(e) end)
print("caught:", err)

print("\nSESSION40-OK")
