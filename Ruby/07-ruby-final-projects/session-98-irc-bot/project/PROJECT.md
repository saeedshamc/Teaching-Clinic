# پروژه جلسه ۹۸ — IRC Bot

## صورت مسئله
یک IRC bot کامل بسازید با معماری modular:

```
irc_bot/
├── message.rb        # IRC message parser
├── bot.rb            # Bot logic
├── server.rb         # Mock server for testing
└── main.rb           # entry point
```

##rubric ارزیابی
- [ ] `IRCMessage` parser برای PRIVMSG/JOIN/PART
- [ ] `IRCBot` با commands (!help, !ping, !time, !echo)
- [ ] `MockIRCServer` برای testing
- [ ] Auto-reconnect
- [ ] Message logging
- [ ] Event handlers
