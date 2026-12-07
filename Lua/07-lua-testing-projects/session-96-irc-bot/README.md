# جلسه ۹۸ — پروژه ۳: IRC Bot

## اهداف یادگیری
- TCP socket networking
- protocol parsing (IRC protocol)
- event-driven architecture
- command handling
- channel management

## پیش‌نیازها
- جلسه‌های ۱ تا ۹۷
- `luarocks install luasocket` (اختیاری — fallback دارد)

## صورت مسئله

یک IRC bot بسازید که:
- به سرور IRC متصل شود
- به channelها join کند
- پیام‌ها را parse کند
- commands را xửاری کند (!help, !ping, !roll)
- به پیام‌ها reply کند
- op/log داشته باشد

## IRC Protocol

```
NICK botname
USER botname 0 * :Bot description
JOIN #channel
PING :server
PONG :server
PRIVMSG #channel :message
```

## کد این جلسه

`code/irc.lua` — IRC client کامل.
`code/bot.lua` — bot logic.
`code/main.lua` — دمو با mock server.
`project/solution/` — نسخهٔ نهایی.
