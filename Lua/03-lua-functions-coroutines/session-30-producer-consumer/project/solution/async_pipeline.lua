-- پروژهٔ جلسه ۳۰ — Async Pipeline
local function pipeline(stages)
  local channels = {}
  for i = 1, #stages do
    channels[i] = makeChannel()
  end
  
  -- producers و consumers
  local cos = {}
  for i, stage in ipairs(stages) do
    cos[i] = coroutine.create(function()
      while true do
        local input = channels[i].receive()
        if input == nil then break end
        local output = stage(input)
        if channels[i+1] then channels[i+1].send(output) end
      end
    end)
  end
  
  return {
    input = channels[1],
    output = channels[#stages],
    cos = cos
  }
end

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

-- تست
local stages = {
  function(x) return x * 2 end,
  function(x) return x + 1 end,
  function(x) return x * 10 end,
}

local p = pipeline(stages)
for _, co in ipairs(p.cos) do coroutine.resume(co) end
for i = 1, 5 do
  p.input.send(i)
end
for i = 1, 5 do
  print(p.output.receive())
end
