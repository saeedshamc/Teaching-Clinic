# جلسه ۱۱۰ — پروژه ۱۵ (Capstone): Personal Assistant

## اهداف یادگیری
- Plugin architecture
- Natural language parsing (ساده)
- Calculator با expression parser
- Persistence (JSON storage)
- Reminder system
- Command dispatch

## Architecture

```
User Input → Parser → Command Router → Plugin Handler → Response
                ↓
           [Calculator, Reminder, Notes, Search, ...]
```

##rubric ارزیابی
- [ ] Plugin architecture
- [ ] Command parser
- [ ] Calculator (expression parser)
- [ ] Reminder system با persistence
- [ ] Multiple plugins
- [ ] Error handling
