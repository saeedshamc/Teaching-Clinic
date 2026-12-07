-- websocket/frame.lua — WebSocket frame encode/decode (RFC 6455)
local Frame = {}

Frame.OPCODES = {
  CONTINUATION = 0x0,
  TEXT = 0x1,
  BINARY = 0x2,
  CLOSE = 0x8,
  PING = 0x9,
  PONG = 0xA,
}

-- === Encode ===
function Frame.encode(opcode, payload, masked)
  masked = masked ~= false  -- client must mask by default
  payload = payload or ""
  local len = #payload
  
  local header = {}
  
  -- byte 0: FIN + opcode
  table.insert(header, string.char(0x80 + opcode))  -- FIN=1
  
  -- byte 1: MASK + payload length
  local maskBit = masked and 0x80 or 0x00
  if len < 126 then
    table.insert(header, string.char(maskBit + len))
  elseif len < 65536 then
    table.insert(header, string.char(maskBit + 126))
    table.insert(header, string.char(math.floor(len / 256), len % 256))
  else
    table.insert(header, string.char(maskBit + 127))
    -- 64-bit length (simplified)
    for i = 7, 0, -1 do
      table.insert(header, string.char(math.floor(len / (256^i)) % 256))
    end
  end
  
  -- masking key
  local maskKey
  if masked then
    maskKey = {}
    for i = 1, 4 do
      maskKey[i] = math.random(0, 255)
      table.insert(header, string.char(maskKey[i]))
    end
  end
  
  -- payload (masked if needed)
  local maskedPayload = {}
  for i = 1, len do
    local b = payload:byte(i)
    if masked then
      b = b ~ maskKey[((i - 1) % 4) + 1]
    end
    table.insert(maskedPayload, string.char(b))
  end
  table.insert(header, table.concat(maskedPayload))
  
  return table.concat(header)
end

function Frame.encodeText(text)
  return Frame.encode(Frame.OPCODES.TEXT, text, true)
end

function Frame.encodeBinary(data)
  return Frame.encode(Frame.OPCODES.BINARY, data, true)
end

function Frame.encodePing(payload)
  return Frame.encode(Frame.OPCODES.PING, payload or "", true)
end

function Frame.encodePong(payload)
  return Frame.encode(Frame.OPCODES.PONG, payload or "", true)
end

function Frame.encodeClose(code, reason)
  local payload = ""
  if code then
    payload = string.char(math.floor(code / 256), code % 256) .. (reason or "")
  end
  return Frame.encode(Frame.OPCODES.CLOSE, payload, true)
end

-- === Decode ===
function Frame.decode(data, pos)
  pos = pos or 1
  if #data - pos + 1 < 2 then return nil end
  
  local b1, b2 = data:byte(pos, pos + 1)
  pos = pos + 2
  
  local fin = (b1 & 0x80) ~= 0
  local opcode = b1 & 0x0F
  local masked = (b2 & 0x80) ~= 0
  local len = b2 & 0x7F
  
  -- extended length
  if len == 126 then
    if #data - pos + 1 < 2 then return nil end
    len = data:byte(pos) * 256 + data:byte(pos + 1)
    pos = pos + 2
  elseif len == 127 then
    if #data - pos + 1 < 8 then return nil end
    len = 0
    for i = 0, 7 do
      len = len * 256 + data:byte(pos + i)
    end
    pos = pos + 8
  end
  
  -- masking key
  local maskKey
  if masked then
    if #data - pos + 1 < 4 then return nil end
    maskKey = {}
    for i = 1, 4 do
      maskKey[i] = data:byte(pos + i - 1)
    end
    pos = pos + 4
  end
  
  -- payload
  if #data - pos + 1 < len then return nil end
  local payload = data:sub(pos, pos + len - 1)
  pos = pos + len
  
  -- unmask
  if masked then
    local unmasked = {}
    for i = 1, len do
      local b = payload:byte(i)
      b = b ~ maskKey[((i - 1) % 4) + 1]
      table.insert(unmasked, string.char(b))
    end
    payload = table.concat(unmasked)
  end
  
  return {
    fin = fin,
    opcode = opcode,
    payload = payload,
  }, pos
end

return Frame
