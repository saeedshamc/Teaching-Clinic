# پاسخ تمرین‌های جلسه ۱۰۶

## آسان
```lua
ws:sendBinary(string.char(0x48, 0x65, 0x6C, 0x6C, 0x6F))
```

### ۲. Reconnect
```lua
function WebSocket:connectWithRetry(maxRetries)
  for i = 1, maxRetries or 3 do
    local ok = pcall(function() self:connect() end)
    if ok then return true end
    socket.sleep(1)
  end
  return false
end
```

## سخت
```lua
-- fragmentation: split large message into continuation frames
function Frame.encodeFragmented(text, chunkSize)
  local frames = {}
  local pos = 1
  while pos <= #text do
    local chunk = text:sub(pos, pos + chunkSize - 1)
    local opcode = (pos == 1) and Frame.OPCODES.TEXT or Frame.OPCODES.CONTINUATION
    table.insert(frames, Frame.encode(opcode, chunk, true))
    pos = pos + chunkSize
  end
  return frames
end
```
