-- pipeline.lua — Data Pipeline
local Pipeline = {}
Pipeline.__index = Pipeline

function Pipeline.new()
  return setmetatable({
    stages = {},
    errors = {},
  }, Pipeline)
end

function Pipeline:addStage(name, fn)
  table.insert(self.stages, {name=name, fn=fn})
end

function Pipeline:run(data)
  local current = data
  for _, stage in ipairs(self.stages) do
    local ok, result = pcall(stage.fn, current)
    if not ok then
      table.insert(self.errors, stage.name .. ": " .. tostring(result))
      return nil
    end
    current = result
  end
  return current
end

function Pipeline:report()
  if #self.errors > 0 then
    print("Errors:")
    for _, e in ipairs(self.errors) do print("  " .. e) end
  else
    print("Pipeline completed successfully")
  end
end

return Pipeline
