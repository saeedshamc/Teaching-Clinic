local Config = {}
Config.__index = Config

function Config.new(defaults)
  local self = setmetatable({}, Config)
  self._values = {}
  self._defaults = defaults or {}
  return self
end

function Config:get(key)
  if self._values[key] ~= nil then return self._values[key] end
  return self._defaults[key]
end

function Config:set(key, value)
  self._values[key] = value
end

local cfg = Config.new({host = "localhost", port = 8080, debug = false})
cfg:set("port", 3000)
print(cfg:get("host"), cfg:get("port"), cfg:get("debug"))
print("DONE")
