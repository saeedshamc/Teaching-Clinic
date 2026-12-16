# جلسه ۱۲۳ — پروژه Sync Worker

## اهداف یادگیری

- ترکیب WorkManager، constraints، progress و observation در یک اپ کامل.
- `CoroutineWorker` با `setProgress` و `Result.success(outputData)`.
- `OneTimeWorkRequest` با network constraints.
- `getWorkInfoByIdFlow` برای reactive UI.
- Retry logic با `runAttemptCount`.
- Chained work با `then`.

## پیش‌نیازها

- جلسات ۱۱۸–۱۲۲ کامل شده باشند.

## زمان پیشنهادی

۶۰ دقیقه.

---

## پروژه — Sync Worker App

یک اپ بسازید که:

1. Data را با `CoroutineWorker` sync کند.
2. Progress را در UI نمایش دهد.
3. Network constraints را رعایت کند.
4. Retry logic داشته باشد.
5. Work status را با Flow observe کند.

### معماری

```
UI (Compose)
    ↓
SyncViewModel (StateFlow)
    ↓
WorkManager
    ↓
SyncWorker (CoroutineWorker)
```

### Deliverables

- `SyncWorker` با progress reporting
- `OneTimeWorkRequest` با constraints
- `SyncViewModel` با `StateFlow`
- `SyncScreen` با progress indicator
- Retry logic با `runAttemptCount`

### ارزیابی

- آیا work با network constraint اجرا می‌شود؟
- آیا progress در UI نمایش داده می‌شود؟
- آیا retry کار می‌کند؟
- آیا work status reactive است؟

---

## جمع‌بندی

این پروژه تمام مفاهیم ماژول background-work را ترکیب می‌کند. شما یک اپ کامل با WorkManager، progress reporting و reactive UI ساختید.

**جلسهٔ بعد:** `18-media-and-device-features/session-124-coil-images/` — Coil و Image Loading
