-- جلسه ۳۴ — Capstone: Async File Processor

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

print("=== Async file processor ===")
local function processFile(filename, stages)
  local channels = {}
  for i = 1, #stages + 1 do
    channels[i] = makeChannel()
  end
  
  -- start stage coroutines
  local cos = {}
  for i, stage in ipairs(stages) do
    cos[i] = coroutine.create(function()
      while true do
        local input = channels[i].receive()
        if input == nil then break end
        local output = stage(input)
        channels[i+1].send(output)
      end
    end)
    coroutine.resume(cos[i])
  end
  
  -- producer: read file
  local producer = coroutine.create(function()
    for line in io.lines(filename) do
      channels[1].send(line)
    end
    channels[1].send(nil)  -- signal end
  end)
  coroutine.resume(producer)
  
  -- consumer: collect results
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

-- تست با فایل موقت
local testFile = "test_input.txt"
local f = io.open(testFile, "w")
f:write("hello\nworld\nlua\nprogramming\n")
f:close()

local stages = {
  function(line) return line:upper() end,
  function(line) return line .. "!" end,
  function(line) return #line end,
}

local results = processFile(testFile, stages)
for _, r in ipairs(results) do
  print(r)
end

os.remove(testFile)

print("\n=== Generator for lines ===")
local function lines(filename)
  return coroutine.wrap(function()
    for line in io.lines(filename) do
      coroutine.yield(line)
    end
  end)
end

local f2 = io.open(testFile, "w")
f2:write("a\nb\nc\n")
f2:close()

for line in lines(testFile) do
  print("line:", line)
end
os.remove(testFile)
