-- پروژهٔ جلسه ۲۸ — Coroutine Master
local function iterator(t)
  local i = 0
  return coroutine.wrap(function()
    while t[i+1] do
      i = i + 1
      coroutine.yield(i, t[i])
    end
  end)
end

local function safeResume(co, ...)
  local ok, err = coroutine.resume(co, ...)
  if not ok then
    print("Error:", err)
    return nil
  end
  return err
end

-- تست
local t = {10, 20, 30, 40}
for i, v in iterator(t) do
  print(i, v)
end

local co = coroutine.create(function()
  error("test error")
end)
safeResume(co)
