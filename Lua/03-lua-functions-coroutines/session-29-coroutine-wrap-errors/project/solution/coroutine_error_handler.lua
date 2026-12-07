-- پروژهٔ جلسه ۲۹ — Coroutine Error Handler
local function safeWrap(f)
  local co = coroutine.create(f)
  return function(...)
    local ok, result = coroutine.resume(co, ...)
    if not ok then
      print("Coroutine error:", result)
      coroutine.close(co)
      return nil
    end
    return result
  end
end

local gen = safeWrap(function()
  coroutine.yield(1)
  error("test error")
  coroutine.yield(2)
end)

print(gen())  -- 1
print(gen())  -- error
print(gen())  -- nil (closed)
