-- پروژهٔ جلسه ۸۷ — تست API wrapper
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. package.path

local API = require("api_wrapper")
local Client = require("http_client")

-- mock http
local function mockHttp(method, url, body, headers)
  print(string.format("  %s %s", method, url))
  if url:match("/auth/login") then
    return {status=200, body='{"token":"abc123","user":{"id":1}}'}
  elseif url:match("/users") then
    return {status=200, body='[{"id":1,"name":"Ali"}]'}
  elseif url:match("/posts") then
    return {status=200, body='[{"id":1,"title":"Hello"}]'}
  end
  return {status=404, body='{"error":"not found"}'}
end

local api = API.new("http://api.test", mockHttp)

print("=== authenticate ===")
local ok = api:authenticate("admin", "pass")
print("auth:", ok)

print("\n=== list users ===")
local ok2, users = api:listUsers(1)
print("users:", users)

print("\n=== create post ===")
local ok3, post = api:createPost({title="Test", body="Content"})
print("post:", post)

print("\nDONE")
