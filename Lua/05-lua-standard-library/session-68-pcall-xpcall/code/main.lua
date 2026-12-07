-- جلسه ۶۸ — pcall/xpcall

print("=== basic pcall ===")
local ok, result = pcall(function()
  return 1 + 2
end)
print("ok:", ok, "result:", result)

local ok2, err = pcall(function()
  error("something went wrong")
end)
print("ok2:", ok2, "err:", err)

print("\n=== pcall با multiple returns ===")
local ok3, a, b = pcall(function()
  return 10, 20, 30
end)
print("ok3:", ok3, "a:", a, "b:", b)

print("\n=== pcall برای risky operation ===")
local function riskyDivide(a, b)
  if b == 0 then error("division by zero") end
  return a / b
end
for _, args in ipairs({{10, 2}, {10, 0}, {5, 5}}) do
  local ok, res = pcall(riskyDivide, args[1], args[2])
  if ok then
    print(args[1], "/", args[2], "=", res)
  else
    print(args[1], "/", args[2], "error:", res)
  end
end

print("\n=== xpcall با error handler ===")
local function errorHandler(err)
  print("  [error handler] caught:", err)
  return "handled: " .. tostring(err)
end
local ok4, res4 = xpcall(function()
  local x = nil
  return x.field
end, errorHandler)
print("xpcall result:", ok4, res4)

print("\n=== xpcall برای debug info ===")
local function debugHandler(err)
  print(debug.traceback("error trace:\n" .. tostring(err), 2))
  return err
end
local ok5, res5 = xpcall(function()
  error("test error")
end, debugHandler)
print("result:", ok5, res5)

print("\n=== nested pcall ===")
local ok6, res6 = pcall(function()
  local ok_inner, res_inner = pcall(function()
    error("inner error")
  end)
  print("inner:", ok_inner, res_inner)
  return "outer success"
end)
print("outer:", ok6, res6)

print("\n=== pcall برای file operations ===")
local ok7, content = pcall(function()
  local f = assert(io.open("nonexistent.txt", "r"))
  return f:read("*a")
end)
print("file read:", ok7, content)

print("\n=== pcall pattern: try/catch ===")
local function try(fn, ...)
  local ok, result = pcall(fn, ...)
  if ok then return {success=true, value=result}
  else return {success=false, error=result} end
end

local function catch(result, handler)
  if result.success then return result.value
  else return handler(result.error) end
end

local r1 = try(function() return 42 end)
print("try success:", catch(r1, function(e) return "error: " .. e end))

local r2 = try(function() error("fail") end)
print("try fail:", catch(r2, function(e) return "caught: " .. e end))

print("\nSESSION68-OK")
