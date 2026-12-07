-- جلسه ۳۸ — __newindex

print("=== basic __newindex ===")
local mt = {
  __newindex = function(self, key, value)
    print("  newindex:", key, "=", value)
    rawset(self, key, value)
  end
}
local t = setmetatable({}, mt)
t.x = 10
t.y = 20
print("t.x:", t.x)

print("\n=== validation ===")
local function makeValidated(fields)
  return {
    __newindex = function(self, key, value)
      local validator = fields[key]
      if validator and not validator(value) then
        error("invalid value for " .. key)
      end
      rawset(self, key, value)
    end
  }
end
local user_mt = makeValidated({
  age = function(v) return type(v) == "number" and v >= 0 end,
  name = function(v) return type(v) == "string" and #v > 0 end,
})
local user = setmetatable({}, user_mt)
user.name = "Ali"
user.age = 25
print("user:", user.name, user.age)

print("\n=== read-only property ===")
local ro_mt = {
  __newindex = function(self, key, value)
    if key == "id" then
      error("id is read-only")
    end
    rawset(self, key, value)
  end
}
local obj = setmetatable({id = 1}, ro_mt)
print("obj.id:", obj.id)
obj.name = "test"  -- ok
print("obj.name:", obj.name)

print("\n=== computed property ===")
local comp_mt = {
  __newindex = function(self, key, value)
    if key == "fullName" then
      local first, last = value:match("^(%S+)%s+(.+)$")
      rawset(self, "firstName", first)
      rawset(self, "lastName", last)
    else
      rawset(self, key, value)
    end
  end
}
local person = setmetatable({}, comp_mt)
person.fullName = "Saeed Ahmadi"
print("first:", person.firstName, "last:", person.lastName)

print("\n=== __newindex only for NEW keys ===")
local t2 = setmetatable({_x = 0}, {
  __newindex = function(self, k, v)
    print("intercepted:", k)
    rawset(self, k, v)
  end
})
t2._x = 5  -- existing key, NOT intercepted
t2.newKey = 10  -- new key, intercepted
print("t2._x:", t2._x)

print("\nSESSION38-OK")
