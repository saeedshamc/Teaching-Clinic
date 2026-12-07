-- safe_executor.lua — Safe Executor
local Executor = {}
Executor.__index = Executor

function Executor.new()
  return setmetatable({
    results = {},
    errors = {},
    retries = 0,
  }, Executor)
end

function Executor:execute(name, fn, ...)
  local args = {...}
  local ok, result = pcall(function()
    return fn(table.unpack(args))
  end)
  if ok then
    table.insert(self.results, {name=name, success=true, value=result})
    return true, result
  else
    table.insert(self.errors, {name=name, error=result})
    return false, result
  end
end

function Executor:executeWithRetry(name, fn, maxRetries, ...)
  local args = {...}
  local lastErr
  for attempt = 1, (maxRetries or 3) do
    local ok, result = self:execute(name, function()
      return fn(table.unpack(args))
    end)
    if ok then return true, result end
    lastErr = result
    self.retries = self.retries + 1
  end
  return false, lastErr
end

function Executor:executeBatch(tasks)
  -- tasks: {{name="task1", fn=function() ... end, args={...}}, ...}
  for _, task in ipairs(tasks) do
    self:execute(task.name, task.fn, table.unpack(task.args or {}))
  end
  return self.results, self.errors
end

function Executor:summary()
  return {
    total = #self.results + #self.errors,
    succeeded = #self.results,
    failed = #self.errors,
    retries = self.retries,
  }
end

function Executor:report()
  local s = self:summary()
  print("=== Execution Report ===")
  print("total:", s.total, "succeeded:", s.succeeded, "failed:", s.failed, "retries:", s.retries)
  if #self.errors > 0 then
    print("\nErrors:")
    for _, e in ipairs(self.errors) do
      print(" ", e.name, ":", e.error)
    end
  end
end

return Executor
