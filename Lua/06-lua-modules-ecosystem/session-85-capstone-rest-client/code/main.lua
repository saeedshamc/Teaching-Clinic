-- جلسه ۸۷ — Capstone: REST Client
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. package.path

local Client = require("http_client")

print("=== REST Client Demo ===")

-- شبیه‌سازی HTTP layer (بدون luasocket)
local function mockHttp(method, url, body, headers)
  print(string.format("  → %s %s", method, url))
  if body then print("    body: " .. body:sub(1, 60)) end
  
  -- fake responses
  if url:match("/users") then
    return {
      status = 200,
      headers = {["Content-Type"] = "application/json"},
      body = '[{"id":1,"name":"Ali"},{"id":2,"name":"Sara"}]'
    }
  elseif url:match("/users/1") then
    return {
      status = 200,
      headers = {["Content-Type"] = "application/json"},
      body = '{"id":1,"name":"Ali","email":"ali@test.com"}'
    }
  elseif method == "POST" then
    return {
      status = 201,
      headers = {["Content-Type"] = "application/json"},
      body = '{"id":3,"name":"New User"}'
    }
  elseif url:match("/error") then
    return {status = 500, body = '{"error":"internal"}'}
  else
    return {status = 404, body = '{"error":"not found"}'}
  end
end

local client = Client.new("http://api.example.com", mockHttp)

print("\nGET /users")
local ok, data = client:get("/users")
print("  status:", ok and "200" or "error")
print("  data:", data:sub(1, 80))

print("\nGET /users/1")
local ok2, user = client:get("/users/1")
print("  user id:", user:match('"id":(%d+)'))
print("  user name:", user:match('"name":"([^"]+)"'))

print("\nPOST /users")
local ok3, created = client:post("/users", {name="New User", email="new@test.com"})
print("  created:", created)

print("\nGET /error")
local ok4, err = client:get("/error")
print("  ok:", ok4, "err:", err)

print("\n=== Headers test ===")
local function echoHttp(method, url, body, headers)
  print("  headers sent:")
  for k, v in pairs(headers or {}) do
    print("    " .. k .. ": " .. v)
  end
  return {status=200, body="{}"}
end
local client2 = Client.new("http://api.test", echoHttp)
client2:setHeader("Authorization", "Bearer token123")
client2:setHeader("X-Custom", "value")
client2:get("/test")

print("\nSESSION87-OK")
