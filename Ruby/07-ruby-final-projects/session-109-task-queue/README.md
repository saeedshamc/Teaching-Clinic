# جلسه ۱۰۹ — پروژه ۱۴: Distributed Task Queue

## اهداف یادگیری
- Priority queue
- Worker pool
- Retry logic با exponential backoff
- Dead-letter queue
- Thread safety
- Task serialization

## Queue Architecture

```
Producer → [Priority Queue] → Worker Pool → [Dead Letter]
                ↓
           [Retry Queue]
```

##rubric ارزیابی
- [ ] Priority queue
- [ ] Worker pool با threads
- [ ] Retry با exponential backoff
- [ ] Dead-letter queue
- [ ] Thread safety (Mutex)
