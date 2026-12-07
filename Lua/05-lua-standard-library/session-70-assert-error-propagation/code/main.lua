-- جلسه ۷۰ — assert و error propagation

print("=== assert basics ===")
local function divide(a, b)
  assert(b ~= 0, "division by zero")
  return a / b
end
print("10/2:", divide(10, 2))
local ok, err = pcall(divide, 10, 0)
print("10/0:", ok, err)

print("\n=== assert با multiple values ===")
local function parseAge(s)
  local age = tonumber(s)
  assert(age, "invalid age: " .. tostring(s))
  assert(age >= 0, "age must be non-negative")
  return age
end
print("age '25':", parseAge("25"))
local ok2, err2 = pcall(parseAge, "abc")
print("age 'abc':", ok2, err2)

print("\n=== error levels ===")
local function level1() error("level1 error", 1) end
local function level2() level1() end
local function level3() level2() end
local ok3, err3 = pcall(level3)
print("level1:", err3)

local function level1b() error("level1b error", 2) end
local function level2b() level1b() end
local function level3b() level2b() end
local ok4, err4 = pcall(level3b)
print("level2:", err4)

local function level1c() error("level1c error", 0) end
local function level2c() level1c() end
local function level3c() level2c() end
local ok5, err5 = pcall(level3c)
print("level0:", err5)

print("\n=== error propagation با context ===")
local function loadConfig(path)
  local ok, content = pcall(function()
    local f = assert(io.open(path, "r"), "cannot open: " .. path)
    return f:read("*a")
  end)
  if not ok then
    error("loadConfig failed: " .. content, 2)
  end
  return content
end

local function processConfig()
  local ok, result = pcall(loadConfig, "missing.txt")
  if not ok then
    error("processConfig: " .. result, 2)
  end
end

local ok6, err6 = pcall(processConfig)
print("propagated:", ok6, err6)

print("\n=== assert vs error ===")
local function useAssert(x)
  assert(type(x) == "number", "x must be number")
  assert(x > 0, "x must be positive")
  return x * 2
end
local ok7, res7 = pcall(useAssert, "hello")
print("assert type:", ok7, res7)

local function useError(x)
  if type(x) ~= "number" then error("x must be number") end
  if x <= 0 then error("x must be positive") end
  return x * 2
end
local ok8, res8 = pcall(useError, "hello")
print("error type:", ok8, res8)

print("\n=== error objects با assert ===")
local function makeError(msg, code)
  return setmetatable({message=msg, code=code}, {
    __tostring = function(s) return "Error["..s.code.."]: "..s.message end
  })
end
local function validateUser(user)
  assert(user ~= nil, makeError("user is nil", 400))
  assert(user.name ~= nil, makeError("name required", 400))
  assert(#user.name >= 2, makeError("name too short", 400))
  return true
end
local ok9, err9 = pcall(validateUser, {name="A"})
print("validation:", ok9, err9)

print("\n=== best practice: descriptive errors ===")
local function badError()
  error("error")  -- bad: not descriptive
end
local function goodError(x)
  if type(x) ~= "number" then
    error("expected number, got " .. type(x) .. " (value: " .. tostring(x) .. ")", 2)
  end
end
local ok10, err10 = pcall(goodError, "hello")
print("good error:", ok10, err10)

print("\nSESSION70-OK")
