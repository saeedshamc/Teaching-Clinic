-- http_client.lua — HTTP Client با DI
local HttpClient = {}
HttpClient.__index = HttpClient

function HttpClient.new(httpLayer)
  return setmetatable({http = httpLayer or HttpClient.defaultHttp}, HttpClient)
end

function HttpClient.defaultHttp(method, url)
  -- در real: luasocket یا curl
  -- برای demo: fake response
  return {status=200, body='{"ok":true}'}
end

function HttpClient:get(url)
  return self.http("GET", url)
end

function HttpClient:post(url, data)
  return self.http("POST", url, data)
end

function HttpClient:request(method, url, data)
  local resp = self.http(method, url, data)
  if resp.status >= 200 and resp.status < 300 then
    return true, resp.body
  else
    return false, "HTTP " .. resp.status
  end
end

function HttpClient:withRetry(fn, maxRetries)
  maxRetries = maxRetries or 3
  for i = 1, maxRetries do
    local ok, result = pcall(fn)
    if ok then return result end
    if i < maxRetries then
      -- در real: sleep
    end
  end
  error("max retries exceeded")
end

return HttpClient
