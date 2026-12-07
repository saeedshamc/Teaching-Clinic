-- assistant/init.lua — Personal Assistant
local Assistant = {}
Assistant.__index = Assistant

local Parser = require("assistant.parser")
local Storage = require("assistant.storage")

function Assistant.new(opts)
  opts = opts or {}
  local self = setmetatable({
    dataFile = opts.dataFile or "assistant_data.json",
    data = {notes={}, reminders={}, settings={}},
    plugins = {},
  }, Assistant)
  
  self:loadPlugins()
  self.data = Storage.load(self.dataFile) or self.data
  
  return self
end

function Assistant:loadPlugins()
  local plugins = {
    "assistant.plugins.notes",
    "assistant.plugins.reminders",
    "assistant.plugins.calc",
    "assistant.plugins.system",
  }
  
  for _, pluginPath in ipairs(plugins) do
    local ok, plugin = pcall(require, pluginPath)
    if ok and plugin and plugin.name then
      self.plugins[plugin.name] = plugin.commands
    end
  end
end

function Assistant:execute(command)
  local parsed = Parser.parse(command)
  if not parsed then return "Unknown command" end
  
  local plugin = self.plugins[parsed.plugin]
  if not plugin then
    return "Unknown plugin: " .. parsed.plugin
  end
  
  local handler = plugin[parsed.action] or plugin.help or plugin.default
  if not handler then
    return "Unknown action: " .. parsed.action
  end
  
  local result = handler(self, parsed.action, parsed.args)
  Storage.save(self.dataFile, self.data)
  
  return result
end

function Assistant:getData()
  return self.data
end

return Assistant
