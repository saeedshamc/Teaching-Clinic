-- پروژهٔ جلسه ۱۰ — Config Manager
local function createConfig(userOpts)
  userOpts = userOpts or {}
  
  return {
    host = userOpts.host or "localhost",
    port = userOpts.port or 8080,
    debug = userOpts.debug or false,
    timeout = userOpts.timeout or 30,
    retries = userOpts.retries or 3,
    ssl = userOpts.ssl ~= nil and userOpts.ssl or true,  -- nil → true, false → false
  }
end

-- تست
local c1 = createConfig()
print("Default:", c1.host, c1.port, c1.debug)

local c2 = createConfig({host = "example.com", port = 443, debug = true})
print("Custom:", c2.host, c2.port, c2.debug)

local c3 = createConfig({ssl = false})
print("SSL false:", c3.ssl)

local c4 = createConfig({timeout = 0})  -- 0 is truthy!
print("Timeout 0:", c4.timeout)
