# جلسه ۱۰۹ — پروژه ۱۴: Distributed Task Queue

## اهداف یادگیری
- task queue architecture
- producer/consumer pattern
- priority queues
- retry و dead-letter
- worker management
- persistence

## پیش‌نیازها
- جلسه‌های ۱ تا ۱۰۸
- coroutine و OOP

## صورت مسئله

یک distributed task queue بسازید که:
- task های first-in-first-out یا priority-based
- چند worker پشتیبانی کند
- retry با exponential backoff
- dead-letter queue داشته باشد
- persistent storage داشته باشد
- stats و monitoring داشته باشد

## ساختار

```
queue/
├── init.lua       -- Queue اصلی
├── task.lua       -- Task definition
├── worker.lua     -- Worker
├── storage.lua    -- Persistence
└── scheduler.lua  -- Scheduling
```

## کد این جلسه

`code/queue/` — queue کامل.
`code/main.lua` — دمو.
