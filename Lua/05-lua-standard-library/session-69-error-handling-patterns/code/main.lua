-- جلسه ۶۹ — Error Handling Patterns

print("=== custom error objects ===")
local function makeError(msg, code)
  return setmetatable({
    message = msg,
    code = code or 1,
    timestamp = os.time(),
  }, {
    __tostring = function(self)
      return "Error[" .. self.code .. "]: " .. self.message
    end,
    __index = {
      isError = function(self) return true end,
    }
  })
end

local function riskyOperation(x)
  if x < 0 then error(makeError("negative value", 400)) end
  if x > 100 then error(makeError("too large", 413)) end
  return x * 2
end

for _, x in ipairs({-5, 50, 200}) do
  local ok, result = pcall(riskyOperation, x)
  if ok then
    print("x=" .. x .. " -> " .. result)
  else
    print("x=" .. x .. " -> " .. tostring(result))
  end
end

print("\n=== error types ===")
local ErrorTypes = {
  Validation = {code=400, name="ValidationError"},
  NotFound = {code=404, name="NotFoundError"},
  Server = {code=500, name="ServerError"},
}

local function makeTypedError(type, msg)
  local t = ErrorTypes[type]
  return setmetatable({
    message = msg,
    code = t.code,
    type = t.name,
  }, {
    __tostring = function(self)
      return self.type .. "[" .. self.code .. "]: " .. self.message
    end
  })
end

local function validateUser(user)
  if not user.name then error(makeTypedError("Validation", "name required")) end
  if not user.email then error(makeTypedError("Validation", "email required")) end
  if #user.name < 2 then error(makeTypedError("Validation", "name too short")) end
end

local ok, err = pcall(validateUser, {name="A"})
print("validation:", ok, err)

print("\n=== Result/Either pattern ===")
local function Result(ok, value)
  return setmetatable({ok=ok, value=value}, {
    __index = {
      isOk = function(self) return self.ok end,
      isErr = function(self) return not self.ok end,
      map = function(self, fn)
        if self.ok then return Result(true, fn(self.value)) end
        return self
      end,
      flatMap = function(self, fn)
        if self.ok then return fn(self.value) end
        return self
      end,
    }
  })
end

local function parseInt(s)
  local n = tonumber(s)
  if n then return Result(true, n) end
  return Result(false, "not a number")
end

local r1 = parseInt("42")
  :map(function(n) return n * 2 end)
  :map(function(n) return n + 1 end)
print("result:", r1.ok, r1.value)

local r2 = parseInt("abc")
  :map(function(n) return n * 2 end)
print("result2:", r2.ok, r2.value)

print("\n=== error propagation ===")
local function level1(x)
  if x == nil then error("level1: nil input") end
  return x
end
local function level2(x)
  local ok, res = pcall(level1, x)
  if not ok then error("level2: " .. res) end
  return res
end
local function level3(x)
  local ok, res = pcall(level2, x)
  if not ok then error("level3: " .. res) end
  return res
end

local ok3, err3 = pcall(level3, nil)
print("propagated:", ok3, err3)

print("\n=== safe defaults ===")
local function withDefault(fn, default)
  local ok, result = pcall(fn)
  if ok then return result end
  return default
end
print("default:", withDefault(function() error("fail") end, "fallback"))
print("value:", withDefault(function() return 42 end, "fallback"))

print("\nSESSION69-OK")
