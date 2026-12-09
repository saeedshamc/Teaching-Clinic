# جلسه ۱۰۵ — پروژه ۱۰: Redis Client (Socket)

## اهداف یادگیری
- TCP socket programming
- RESP (Redis Serialization Protocol)
- Command encoding/decoding
- Connection management
- Pub/Sub pattern

## RESP Protocol

```
*2\r\n$3\r\nGET\r\n$3\r\nkey\r\n
```

##rubric ارزیابی
- [ ] RESP encoder/decoder
- [ ] TCP connection
- [ ] GET/SET/DEL commands
- [ ] INCR command
- [ ] Error handling
- [ ] Mock server for testing
