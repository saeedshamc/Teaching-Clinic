-- config.lua — configuration for C app
-- stubs برای اجرای standalone (در C واقعی اینها register می‌شوند)
c_log = c_log or function(msg) print("[LOG] " .. msg) end
c_get_env = c_get_env or function(name) return os.getenv(name) end

local config = {
  app = {
    name = "MyApp",
    version = "1.0.0",
    debug = true
  },
  database = {
    host = "localhost",
    port = 5432,
    name = "mydb"
  },
  logging = {
    level = "info",
    file = "app.log"
  }
}

function get_setting(key)
  local parts = {}
  for part in key:gmatch("[^%.]+") do table.insert(parts, part) end
  local current = config
  for _, p in ipairs(parts) do
    if type(current) ~= "table" then return nil end
    current = current[p]
  end
  return current
end

-- log startup
c_log("application starting...")
local env = c_get_env("HOME") or c_get_env("USERPROFILE")
c_log("home dir: " .. tostring(env))
