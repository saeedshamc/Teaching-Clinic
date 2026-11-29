# پروژه جلسه ۱۱۴ — Firestore Notes App

## صورت پروژه
یک اپ یادداشت با Firestore بسازید:
1. Auth gate با Firebase Auth (از جلسه ۱۱۳)
2. هر کاربر فقط notes خودش را ببیند
3. CRUD کامل روی `notes` collection
4. Real-time updates با `snapshots()`
5. Search در title/body
6. Sort بر اساس createdAt
7. Delete با confirmation dialog

## ساختار Firestore
```
notes/{noteId}
  title: string
  body: string
  userId: string
  createdAt: timestamp
```

## نکات
- `where('userId', isEqualTo: uid)` برای filter کاربر
- `orderBy('createdAt', descending: true)` برای جدیدترین اول
- Security rules را طوری بنویسید که هر کاربر فقط docs خودش را ببیند
