-- app.lua — Modular App با Plugin System
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. package.path

local PluginLoader = require("plugin_loader")

local app = PluginLoader.new()

-- === Core plugins ===
app:registerPlugin({
  name = "core",
  version = "1.0",
  init = function(ctx)
    ctx.core = {
      started = os.time(),
      version = "1.0.0",
    }
    print("core initialized")
  end,
  update = function(ctx, dt) end,
  shutdown = function(ctx)
    local uptime = os.time() - ctx.core.started
    print("core shutdown, uptime: " .. uptime .. "s")
  end,
})

app:registerPlugin({
  name = "auth",
  version = "1.0",
  dependencies = {"core"},
  init = function(ctx)
    ctx.auth = {
      users = {},
      sessions = {},
    }
    ctx.auth.register = function(username, password)
      ctx.auth.users[username] = {password=password, role="user"}
      return true
    end
    ctx.auth.login = function(username, password)
      local user = ctx.auth.users[username]
      if user and user.password == password then
        local token = tostring(math.random(100000, 999999))
        ctx.auth.sessions[token] = username
        return token
      end
      return nil
    end
    print("auth plugin initialized")
  end,
  update = function(ctx, dt) end,
  shutdown = function(ctx) print("auth plugin shutdown") end,
})

app:registerPlugin({
  name = "database",
  version = "1.0",
  dependencies = {"core"},
  init = function(ctx)
    ctx.db = {
      tables = {},
      data = {},
    }
    ctx.db.createTable = function(name)
      ctx.db.tables[name] = true
      ctx.db.data[name] = {}
    end
    ctx.db.insert = function(table, row)
      table.insert(ctx.db.data[table], row)
      return #ctx.db.data[table]
    end
    ctx.db.findAll = function(table)
      return ctx.db.data[table] or {}
    end
    print("database plugin initialized")
  end,
  update = function(ctx, dt) end,
  shutdown = function(ctx) print("database plugin shutdown") end,
})

app:registerPlugin({
  name = "cache",
  version = "1.0",
  dependencies = {"core"},
  init = function(ctx)
    ctx.cache = {
      data = {},
      ttl = {},
    }
    ctx.cache.set = function(key, value, ttl)
      ctx.cache.data[key] = value
      ctx.cache.ttl[key] = ttl or 60
    end
    ctx.cache.get = function(key)
      return ctx.cache.data[key]
    end
    ctx.cache.clear = function()
      ctx.cache.data = {}
      ctx.cache.ttl = {}
    end
    print("cache plugin initialized")
  end,
  update = function(ctx, dt)
    -- cleanup expired
    for key, expire in pairs(ctx.cache.ttl) do
      expire = expire - dt
      ctx.cache.ttl[key] = expire
      if expire <= 0 then
        ctx.cache.data[key] = nil
        ctx.cache.ttl[key] = nil
      end
    end
  end,
  shutdown = function(ctx) print("cache plugin shutdown") end,
})

-- === Load and run ===
app:loadAll()
local ctx = app.app

print("\n=== Using plugins ===")
-- auth
ctx.auth.register("admin", "secret123")
local token = ctx.auth.login("admin", "secret123")
print("login token:", token)

-- database
ctx.db.createTable("users")
ctx.db.insert("users", {name="Ali", role="admin"})
ctx.db.insert("users", {name="Sara", role="user"})
print("users:", #ctx.db.findAll("users"))

-- cache
ctx.cache.set("config", {theme="dark"}, 30)
print("cached config:", ctx.cache.get("config").theme)

-- run for a bit
for i = 1, 60 do app:update(1/60) end

app:shutdown()
print("\nDONE")
