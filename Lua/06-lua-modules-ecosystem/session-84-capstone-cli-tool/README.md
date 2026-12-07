# جلسه ۸۶ — Capstone: CLI Tool با Argparse-like

## اهداف یادگیری
- ساخت CLI parser کامل
- subcommands و options
- help generation
- config file integration
- error handling

## پیش‌نیازها
- جلسه‌های ۱ تا ۸۵

## معماری

```
mycli.lua
├── argument parser
├── command registry
├── help system
├── config loader
└── main entry
```

## مثال

```bash
lua mycli.lua --config app.conf serve --port 8080 --verbose
lua mycli.lua user add --name Ali --email ali@test.com
lua mycli.lua user list --format json
```

## کد این جلسه

`code/cli.lua` — فریمورک CLI کامل.
`code/main.lua` — دمو با چند command.
`project/solution/` — نسخهٔ نهایی.
