-- پروژهٔ جلسه ۵۲ — Extensible App Framework
local Plugin = {}
Plugin.__index = Plugin
function Plugin.new(name, config)
  return setmetatable({name=name, config=config or {}, enabled=true}, Plugin)
end
function Plugin:setup(app) self.app = app end
function Plugin:init() end
function Plugin:beforeUpdate(dt) end
function Plugin:update(dt) end
function Plugin:afterUpdate(dt) end
function Plugin:destroy() end

local AuthPlugin = setmetatable({}, {__index = Plugin})
AuthPlugin.__index = AuthPlugin
function AuthPlugin.new(config)
  local p = Plugin.new("auth", config)
  p.tokens = {}
  return setmetatable(p, AuthPlugin)
end
function AuthPlugin:init()
  print("[auth] initialized, secret:", self.config.secret or "none")
end
function AuthPlugin:login(user, pass)
  if user == "admin" and pass == "secret" then
    self.tokens[user] = true
    return true
  end
  return false
end
function AuthPlugin:isLoggedIn(user) return self.tokens[user] == true end
function AuthPlugin:update(dt) end
function AuthPlugin:destroy() print("[auth] destroyed") end

local App = {}
App.__index = App
function App.new(config)
  return setmetatable({
    config = config or {}, plugins = {}, running = false,
    hooks = {},
  }, App)
end
function App:use(plugin)
  plugin:setup(self)
  table.insert(self.plugins, plugin)
end
function App:on(event, fn)
  self.hooks[event] = self.hooks[event] or {}
  table.insert(self.hooks[event], fn)
end
function App:emit(event, ...)
  for _, fn in ipairs(self.hooks[event] or {}) do fn(...) end
end
function App:start()
  self.running = true
  for _, p in ipairs(self.plugins) do
    if p.enabled then p:init() end
  end
  self:emit("app:start")
  print("app started")
end
function App:update(dt)
  for _, p in ipairs(self.plugins) do
    if p.enabled then
      p:beforeUpdate(dt)
      p:update(dt)
      p:afterUpdate(dt)
    end
  end
  self:emit("app:update", dt)
end
function App:stop()
  self.running = false
  for _, p in ipairs(self.plugins) do p:destroy() end
  self:emit("app:stop")
  print("app stopped")
end

-- تست
local app = App.new({debug = true})
app:on("app:start", function() print("hook: app started") end)
app:on("app:update", function(dt) print("hook: update", dt) end)

local auth = AuthPlugin.new({secret = "mysecret"})
app:use(auth)
app:start()
print("login:", auth:login("admin", "secret"))
print("isLoggedIn:", auth:isLoggedIn("admin"))
app:update(0.016)
app:update(0.016)
app:stop()
print("DONE")
