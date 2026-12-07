-- جلسه ۸۹ — Capstone: Plugin System
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. package.path

local PluginLoader = require("plugin_loader")

print("=== Plugin System Demo ===")

local loader = PluginLoader.new()

-- ساخت pluginهای نمونه در حافظه
loader:registerPlugin({
  name = "logger",
  version = "1.0",
  init = function(app)
    app.logger = function(msg) print("[LOG] " .. msg) end
    app.logger("logger plugin initialized")
  end,
  update = function(app, dt) end,
  shutdown = function(app) app.logger("logger plugin shutdown") end,
})

loader:registerPlugin({
  name = "counter",
  version = "1.0",
  dependencies = {"logger"},
  init = function(app)
    app.counter = {value = 0}
    app.logger("counter plugin initialized")
  end,
  update = function(app, dt)
    app.counter.value = app.counter.value + 1
    if app.counter.value % 60 == 0 then
      app.logger("counter: " .. app.counter.value)
    end
  end,
  shutdown = function(app)
    app.logger("counter final value: " .. app.counter.value)
  end,
})

loader:registerPlugin({
  name = "stats",
  version = "1.0",
  dependencies = {"counter"},
  init = function(app)
    app.stats = {uptime = 0, ticks = 0}
    app.logger("stats plugin initialized")
  end,
  update = function(app, dt)
    app.stats.uptime = app.stats.uptime + dt
    app.stats.ticks = app.stats.ticks + 1
  end,
  shutdown = function(app)
    app.logger(string.format("stats: %d ticks, %.1fs uptime",
      app.stats.ticks, app.stats.uptime))
  end,
})

print("\nLoading plugins...")
loader:loadAll()

print("\nRunning 120 frames...")
for i = 1, 120 do
  loader:update(1/60)
end

print("\nShutting down...")
loader:shutdown()

print("\nLoaded plugins:", #loader.loaded)
for _, p in ipairs(loader.loaded) do
  print("  " .. p.name .. " v" .. p.version)
end

print("\nSESSION89-OK")
