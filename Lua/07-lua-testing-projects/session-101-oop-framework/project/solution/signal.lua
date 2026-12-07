-- signal.lua — Simple event/signal system
local Signal = {}
Signal.__index = Signal

function Signal.new()
  return setmetatable({
    _handlers = {},
    _once = {},
  }, Signal)
end

function Signal:Connect(callback)
  table.insert(self._handlers, callback)
  return {
    Disconnect = function()
      for i, h in ipairs(self._handlers) do
        if h == callback then
          table.remove(self._handlers, i)
          break
        end
      end
    end
  }
end

function Signal:ConnectOnce(callback)
  local conn
  conn = self:Connect(function(...)
    conn:Disconnect()
    callback(...)
  end)
  return conn
end

function Signal:Fire(...)
  for _, handler in ipairs(self._handlers) do
    local ok, err = pcall(handler, ...)
    if not ok then
      warn("Signal handler error: " .. tostring(err))
    end
  end
end

function Signal:Wait()
  local co = coroutine.running()
  self:ConnectOnce(function(...)
    coroutine.resume(co, ...)
  end)
  return coroutine.yield()
end

function Signal:Destroy()
  self._handlers = {}
  self._once = {}
end

return Signal
