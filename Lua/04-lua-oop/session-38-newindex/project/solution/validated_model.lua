local Model = {}
Model.__index = Model

function Model.new(schema)
  local self = setmetatable({_data = {}, _schema = schema}, {
    __index = Model,
    __newindex = function(t, k, v)
      local validator = rawget(t, "_schema")[k]
      if validator and not validator(v) then
        error("invalid value for field '" .. k .. "'")
      end
      rawset(t._data, k, v)
    end,
    __index = function(t, k)
      return rawget(t._data, k)
    end
  })
  return self
end

local user = Model.new({
  name = function(v) return type(v) == "string" and #v > 0 end,
  age = function(v) return type(v) == "number" and v > 0 and v < 150 end,
  email = function(v) return type(v) == "string" and v:match("@") ~= nil end,
})

user.name = "Test"
user.age = 30
user.email = "test@example.com"
print(user.name, user.age, user.email)

local ok, err = pcall(function() user.age = -5 end)
print("validation:", ok, err)
print("DONE")
