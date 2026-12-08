# جلسه ۹۸ — پروژه ۳: IRC Bot

## اهداف یادگیری
- Socket programming با `socket`
- IRC protocol parsing
- Event-driven architecture
- Mock server برای testing
- Regex برای message parsing

## IRC Protocol

```
:NICK!USER@HOST PRIVMSG #channel :message
```

##rubric ارزیابی
- [ ] Socket connection به IRC server
- [ ] Message parsing (PRIVMSG, JOIN, PART)
- [ ] Respond to commands (!help, !ping)
- [ ] Mock server برای testing
- [ ] Auto-reconnect
- [ ] Logging
