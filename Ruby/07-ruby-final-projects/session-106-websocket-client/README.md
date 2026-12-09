# جلسه ۱۰۶ — پروژه ۱۱: WebSocket Client

## اهداف یادگیری
- HTTP Upgrade handshake
- WebSocket frame encoding/decoding
- Masking (client→server)
- Opcode handling (text, binary, ping, pong, close)
- Mock WebSocket server

## Frame Format

```
 0                   1                   2                   3
 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1
+-+-+-+-+-------+-+-------------+-------------------------------+
|F|R|R|R| opcode|M| Payload len |    Extended payload length    |
|I|S|S|S|  (4)  |A|     (7)     |             (16/64)           |
|N|V|V|V|       |S|             |   (if payload len==126/127)   |
| |1|2|3|       |K|             |                               |
+-+-+-+-+-------+-+-------------+ - - - - - - - - - - - - - - - +
|     Extended payload length continued, if payload len == 127  |
+ - - - - - - - - - - - - - - - +-------------------------------+
|                               |Masking-key, if MASK set to 1  |
+-------------------------------+-------------------------------+
| Masking-key (continued)       |          Payload Data         |
+-------------------------------- - - - - - - - - - - - - - - - +
:                     Payload Data continued ...                :
+ - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - +
|                     Payload Data continued ...                |
+---------------------------------------------------------------+
```

## Opcodes

| Opcode | Meaning |
|---|---|
| 0x0 | Continuation |
| 0x1 | Text |
| 0x2 | Binary |
| 0x8 | Close |
| 0x9 | Ping |
| 0xA | Pong |

##rubric ارزیابی
- [ ] HTTP Upgrade handshake
- [ ] Frame encoding (client→server with masking)
- [ ] Frame decoding (server→client)
- [ ] Text/Binary/Ping/Pong/Close opcodes
- [ ] Mock server
