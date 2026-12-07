-- پروژهٔ جلسه ۳۴ — File Processing Pipeline
local function makeChannel()
  local queue = {}
  local waiting = nil
  return {
    send = function(v)
      if waiting then
        local co = waiting
        waiting = nil
        coroutine.resume(co, v)
      else
        table.insert(queue, v)
      end
    end,
    receive = function()
      if #queue > 0 then return table.remove(queue, 1)
      else
        local co = coroutine.running()
        waiting = co
        return coroutine.yield()
      end
    end
  }
end

local function processFile(filename, stages)
  local channels = {}
  for i = 1, #stages + 1 do
    channels[i] = makeChannel()
  end
  
  for i, stage in ipairs(stages) do
    local co = coroutine.create(function()
      while true do
        local input = channels[i].receive()
        if input == nil then break end
        local ok, output = pcall(stage, input)
        if ok then
          channels[i+1].send(output)
        else
          channels[i+1].send("ERROR: " .. tostring(output))
        end
      end
    end)
    coroutine.resume(co)
  end
  
  local producer = coroutine.create(function()
    for line in io.lines(filename) do
      channels[1].send(line)
    end
    channels[1].send(nil)
  end)
  coroutine.resume(producer)
  
  local results = {}
  local consumer = coroutine.create(function()
    while true do
      local v = channels[#stages+1].receive()
      if v == nil then break end
      table.insert(results, v)
    end
  end)
  coroutine.resume(consumer)
  
  return results
end

-- تست
local testFile = "input.txt"
local f = io.open(testFile, "w")
f:write("hello\nworld\nlua\n")
f:close()

local results = processFile(testFile, {
  function(l) return l:upper() end,
  function(l) return l .. "!" end,
})
for _, r in ipairs(results) do print(r) end
os.remove(testFile)
