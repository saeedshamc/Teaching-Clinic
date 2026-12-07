-- websocket/handshake.lua — HTTP Upgrade handshake
local Handshake = {}

function Handshake.generateKey()
  -- در real از base64 random bytes استفاده می‌شود
  local chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"
  local key = {}
  for i = 1, 16 do
    key[i] = chars:sub(math.random(1, #chars), math.random(1, #chars))
  end
  -- base64-like encoding
  local raw = table.concat(key)
  return (raw:gsub(".", function(c)
    return string.format("%02x", c:byte())
  end))
end

function Handshake.buildRequest(opts)
  local lines = {
    "GET " .. opts.path .. " HTTP/1.1",
    "Host: " .. opts.host .. ":" .. opts.port,
    "Upgrade: websocket",
    "Connection: Upgrade",
    "Sec-WebSocket-Key: " .. opts.key,
    "Sec-WebSocket-Version: 13",
  }
  
  if opts.protocols and #opts.protocols > 0 then
    table.insert(lines, "Sec-WebSocket-Protocol: " .. table.concat(opts.protocols, ", "))
  end
  
  table.insert(lines, "")
  table.insert(lines, "")
  return table.concat(lines, "\r\n")
end

function Handshake.validateResponse(response, key)
  if not response then return false end
  
  -- در real باید Sec-WebSocket-Accept را verify کرد
  return response:match("101") ~= nil and
         response:match("[Uu]pgrade:%s*websocket") ~= nil
end

return Handshake
