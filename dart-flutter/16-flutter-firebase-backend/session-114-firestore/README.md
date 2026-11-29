# جلسه ۱۱۴ — Cloud Firestore

## اهداف یادگیری
- ساختار Firestore (collections, documents, fields)
- خواندن و نوشتن سند
- Stream-based queries (real-time listeners)
- Query با where/orderBy/limit
- Transactions و batch writes
- Security rules مفهومی

## پیش‌نیازها
- جلسه‌های ۱۰۶–۱۱۱ (local storage)، جلسه ۱۱۳ (auth)

## مدت زمان پیشنهادی
۶۰ دقیقه

## درس

### ساختار Firestore
```
collection: 'users'
  document: 'userId123'
    field: 'name' → 'Ali'
    field: 'email' → 'ali@x.com'
    subcollection: 'posts'
      document: 'postId456'
        field: 'title' → 'Hello'
```
- **Collection** → گروهی از documents
- **Document** → یک رکورد با ID یکتا
- **Field** → دادهٔ داخل document
- **Subcollection** → collection تو در تو داخل document

### Setup در Firebase Console
1. Firestore Database → Create database
2. Start in test mode (برای dev) یا production mode
3. Rules را بعداً تنظیم کنید

### CRUD پایه
```dart
import 'package:cloud_firestore/cloud_firestore.dart';

final db = FirebaseFirestore.instance;

// Create
await db.collection('users').add({
  'name': 'Ali',
  'email': 'ali@x.com',
  'createdAt': FieldValue.serverTimestamp(),
});

// Create با ID مشخص
await db.collection('users').doc('user123').set({
  'name': 'Ali',
  'email': 'ali@x.com',
});

// Read one
final doc = await db.collection('users').doc('user123').get();
final data = doc.data();

// Read all
final snap = await db.collection('users').get();
snap.docs.forEach((doc) => print(doc.data()));

// Update
await db.collection('users').doc('user123').update({
  'name': 'Ali Rezaei',
});

// Delete
await db.collection('users').doc('user123').delete();
```

### Real-time Stream — مزیت بزرگ Firestore
```dart
StreamBuilder<QuerySnapshot>(
  stream: db.collection('users').snapshots(),
  builder: (context, snap) {
    if (!snap.hasData) return CircularProgressIndicator();
    final users = snap.data!.docs;
    return ListView.builder(
      itemCount: users.length,
      itemBuilder: (_, i) => ListTile(
        title: Text(users[i]['name']),
      ),
    );
  },
)
```
هر بار که داده در Firestore تغییر کند (از هر کلاینتی)، UI خودکار آپدیت می‌شود — بدون refresh.

### Query
```dart
// Where
final snap = await db.collection('users')
    .where('age', isGreaterThan: 18)
    .get();

// Order + limit
final snap = await db.collection('posts')
    .orderBy('createdAt', descending: true)
    .limit(10)
    .get();

// Compound query
final snap = await db.collection('users')
    .where('role', isEqualTo: 'admin')
    .where('active', isEqualTo: true)
    .orderBy('name')
    .get();
```

### Transactions
```dart
await db.runTransaction((txn) async {
  final doc = await txn.get(db.collection('accounts').doc('acc1'));
  final balance = doc['balance'];
  txn.update(db.collection('accounts').doc('acc1'), {
    'balance': balance - 100,
  });
});
```

### Batch Write
```dart
final batch = db.batch();
batch.set(db.collection('users').doc('u1'), {'name': 'A'});
batch.set(db.collection('users').doc('u2'), {'name': 'B'});
batch.delete(db.collection('users').doc('u3'));
await batch.commit();
```

## خطاهای رایج
- `doc.data()` را بدون چک null استفاده کردن → `DocumentSnapshot.exists` را چک کنید
- Query بدون index → Firestore می‌گوید index لازم است، باید در console بسازید
- فراموش کردن `FieldValue.serverTimestamp()` برای زمان سرور
- Security rules را نادیده گرفتن → در production mode همه چیز deny است مگر rules
- ذخیرهٔ password در Firestore → هرگز؛ Auth خودش مدیریت می‌کند

## کد این جلسه
`lib/main.dart` یک CRUD app روی Firestore با StreamBuilder می‌سازد.

## جمع‌بندی
- Firestore = NoSQL ابری با real-time sync
- `snapshots()` برای reactive UI
- Transactions برای atomicity
- Security rules برای دسترسی کنترل‌شده

**جلسه بعد:** جلسه ۱۱۵ — Firebase Storage و FCM (push notifications).
