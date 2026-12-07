-- runner.lua — تست HTTP client با mock
package.path = ".;./?.lua;" .. package.path
local HttpClient = require("http_client")

local pass, fail = 0, 0
local function test(name, fn)
  local ok, err = pcall(fn)
  if ok then pass = pass + 1; print("PASS: " .. name)
  else fail = fail + 1; print("FAIL: " .. name .. " — " .. tostring(err)) end
end
local function eq(a, b) if a ~= b then error("expected "..tostring(b).." got "..tostring(a)) end end

-- === Mock HTTP layer ===
local mockResponses = {}
local mockHttp = function(method, url, data)
  local key = method .. " " .. url
  return mockResponses[key] or {status=404, body="not found"}
end

test("GET success", function()
  mockResponses["GET http://api.test/users"] = {status=200, body='[{"id":1}]'}
  local client = HttpClient.new(mockHttp)
  local ok, body = client:request("GET", "http://api.test/users")
  eq(ok, true)
  eq(body, '[{"id":1}]')
end)

test("POST success", function()
  mockResponses["POST http://api.test/users"] = {status=201, body='{"id":2}'}
  local client = HttpClient.new(mockHttp)
  local ok = client:request("POST", "http://api.test/users", {name="x"})
  eq(ok, true)
end)

test("404 error", function()
  local client = HttpClient.new(mockHttp)
  local ok, err = client:request("GET", "http://api.test/missing")
  eq(ok, false)
  eq(err, "HTTP 404")
end)

test("500 error", function()
  mockResponses["GET http://api.test/error"] = {status=500, body="error"}
  local client = HttpClient.new(mockHttp)
  local ok = client:request("GET", "http://api.test/error")
  eq(ok, false)
end)

-- === Spy: track calls ===
local calls = {}
local spyHttp = function(method, url, data)
  table.insert(calls, {method=method, url=url, data=data})
  return {status=200, body="ok"}
end

test("spy tracks calls", function()
  calls = {}
  local client = HttpClient.new(spyHttp)
  client:get("http://a.com")
  client:post("http://b.com", {x=1})
  eq(#calls, 2)
  eq(calls[1].method, "GET")
  eq(calls[2].method, "POST")
end)

print(string.format("\n%d passed, %d failed", pass, fail))
