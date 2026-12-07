-- http_client.lua — REST Client
local Client = {}
Client.__index = Client

function Client.new(baseURL, httpLayer)
  return setmetatable({
    baseURL = baseURL or "http://localhost",
    http = httpLayer,
    headers = {},
    timeout = 30,
  }, Client)
end

function Client:setHeader(name, value)
  self.headers[name] = value
end

function Client:buildURL(path)
  if path:sub(1,1) == "/" then
    return self.baseURL .. path
  end
  return self.baseURL .. "/" .. path
end

function Client:request(method, path, body, extraHeaders)
  local url = self:buildURL(path)
  
  -- merge headers
  local headers = {}
  for k, v in pairs(self.headers) do headers[k] = v end
  if extraHeaders then
    for k, v in pairs(extraHeaders) do headers[k] = v end
  end
  
  -- default content-type for body
  if body and not headers["Content-Type"] then
    headers["Content-Type"] = "application/json"
  end
  
  -- encode body if table
  if type(body) == "table" then
    body = self:encodeJSON(body)
  end
  
  -- call http layer
  local httpFn = self.http
  if not httpFn then
    -- try luasocket
    local ok, http = pcall(require, "socket.http")
    if ok then
      httpFn = function(method, url, body, headers)
        return http.request({
          url=url, method=method,
          headers=headers,
          source=body and require("ltn12").source.string(body) or nil
        })
      end
    else
      error("no http layer available")
    end
  end
  
  local resp = httpFn(method, url, body, headers)
  if not resp then
    return false, "request failed"
  end
  
  -- normalize response
  local status = resp.status or 0
  local respBody = resp.body or resp
  
  if status >= 200 and status < 300 then
    return true, respBody, resp.headers
  else
    return false, respBody, resp.headers, status
  end
end

function Client:get(path, headers)
  return self:request("GET", path, nil, headers)
end

function Client:post(path, body, headers)
  return self:request("POST", path, body, headers)
end

function Client:put(path, body, headers)
  return self:request("PUT", path, body, headers)
end

function Client:delete(path, headers)
  return self:request("DELETE", path, nil, headers)
end

function Client:patch(path, body, headers)
  return self:request("PATCH", path, body, headers)
end

-- === JSON helpers ===
function Client:encodeJSON(t)
  -- simple encoder for demo
  local parts = {}
  if type(t) ~= "table" then return tostring(t) end
  
  -- check array
  local isArray = true
  for k in pairs(t) do
    if type(k) ~= "number" then isArray = false break end
  end
  
  if isArray then
    for _, v in ipairs(t) do
      table.insert(parts, self:encodeJSON(v))
    end
    return "[" .. table.concat(parts, ",") .. "]"
  else
    for k, v in pairs(t) do
      table.insert(parts, '"' .. tostring(k) .. '":' .. self:encodeJSON(v))
    end
    return "{" .. table.concat(parts, ",") .. "}"
  end
end

function Client:decodeJSON(str)
  -- simple decoder — use session-74 JSON if available
  local ok, JSON = pcall(require, "json_parser")
  if ok then return JSON.decode(str) end
  -- fallback: minimal parser
  return str
end

return Client
