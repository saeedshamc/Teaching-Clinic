-- پروژهٔ جلسه ۳۲ — Coroutine Debugger
local function createDebugger()
  local logs = {}
  return {
    log = function(msg)
      local co = coroutine.running()
      table.insert(logs, string.format("%s: %s", tostring(co), msg))
    end,
    status = function(co)
      return coroutine.status(co)
    end,
    resume = function(co, ...)
      local ok, result = coroutine.resume(co, ...)
      table.insert(logs, string.format("resume: %s -> %s", tostring(co), tostring(result)))
      return ok, result
    end,
    getLogs = function() return logs end
  }
end

local dbg = createDebugger()
local co = coroutine.create(function()
  dbg.log("start")
  coroutine.yield("paused")
  dbg.log("end")
  return "done"
end)

dbg.resume(co)
dbg.resume(co)
for _, l in ipairs(dbg.getLogs()) do print(l) end
