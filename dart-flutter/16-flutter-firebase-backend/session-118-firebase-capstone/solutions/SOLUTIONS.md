# پاسخ تمرین‌های جلسه ۱۱۸

## آسان

### ۱. Sign out
```dart
IconButton(
  icon: const Icon(Icons.logout),
  onPressed: () => FirebaseAuth.instance.signOut(),
)
```

### ۲. displayName
```dart
// هنگام sign up:
await FirebaseFirestore.instance
    .collection('users').doc(uid)
    .set({'displayName': nameCtrl.text});

// در UI:
final userDoc = await FirebaseFirestore.instance
    .collection('users').doc(uid).get();
final name = userDoc.data()?['displayName'];
```

## متوسط

### ۳. Profile image
```dart
final picked = await ImagePicker().pickImage(source: ImageSource.gallery);
if (picked != null) {
  final bytes = await picked.readAsBytes();
  final ref = FirebaseStorage.instance.ref('avatars/$uid.jpg');
  await ref.putData(bytes);
  final url = await ref.getDownloadURL();
  await FirebaseFirestore.instance
      .collection('users').doc(uid)
      .update({'photoURL': url});
}
```

### ۴. Pagination
```dart
DocumentSnapshot? lastDoc;
final firstPage = await FirebaseFirestore.instance
    .collection('posts')
    .orderBy('createdAt', descending: true)
    .limit(20)
    .get();
lastDoc = firstPage.docs.last;

final nextPage = await FirebaseFirestore.instance
    .collection('posts')
    .orderBy('createdAt', descending: true)
    .startAfterDocument(lastDoc)
    .limit(20)
    .get();
```

## سخت

### ۵. Comments
```dart
// posts/{postId}/comments/{commentId}
await FirebaseFirestore.instance
    .collection('posts').doc(postId)
    .collection('comments').add({
  'userId': uid,
  'text': text,
  'createdAt': FieldValue.serverTimestamp(),
});
```

### ۶. Security rules for likes
```javascript
match /posts/{postId} {
  allow update: if request.auth != null &&
    request.resource.data.likedBy.hasOnly(
      request.resource.data.likedBy.removeAll([request.auth.uid])
        .concat([request.auth.uid])
    );
}
```

### ۷. Local notifications
```dart
final flutterLocalNotifications = FlutterLocalNotificationsPlugin();
await flutterLocalNotifications.initialize(
  const InitializationSettings(
    android: AndroidInitializationSettings('@mipmap/ic_launcher'),
    iOS: DarwinInitializationSettings(),
  ),
);
FirebaseMessaging.onMessage.listen((message) async {
  await flutterLocalNotifications.show(
    0, message.notification?.title, message.notification?.body,
    const NotificationDetails(android: AndroidNotificationDetails('ch', 'Notifications')),
  );
});
```
