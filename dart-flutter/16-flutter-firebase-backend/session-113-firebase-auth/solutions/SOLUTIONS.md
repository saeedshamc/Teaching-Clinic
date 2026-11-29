# پاسخ تمرین‌های جلسه ۱۱۳

## آسان

### ۱. Anonymous sign-in
```dart
Future<void> _anonymousSignIn() async {
  await FirebaseAuth.instance.signInAnonymously();
}
```

### ۲. Password reset
```dart
Future<void> _resetPassword() async {
  final email = _emailCtrl.text.trim();
  if (email.isEmpty) return;
  await FirebaseAuth.instance.sendPasswordResetEmail(email: email);
  // SnackBar: «ایمیل بازیابی ارسال شد»
}
```

## متوسط

### ۳. Update profile
```dart
await user.updateDisplayName('New Name');
await user.updatePhotoURL('https://example.com/photo.jpg');
await user.reload(); // برای به‌روزرسانی currentUser
```

### ۴. verifyBeforeUpdateEmail
```dart
await user.verifyBeforeUpdateEmail('new@example.com');
// کاربر باید ایمیل verification را تأیید کند
```

## سخت

### ۵. Link anonymous to Google
```dart
Future<void> linkAnonymousToGoogle() async {
  final user = FirebaseAuth.instance.currentUser;
  if (user == null || !user.isAnonymous) return;

  final googleUser = await GoogleSignIn().signIn();
  if (googleUser == null) return;
  final googleAuth = await googleUser.authentication;
  final credential = GoogleAuthProvider.credential(
    accessToken: googleAuth.accessToken,
    idToken: googleAuth.idToken,
  );
  await user.linkWithCredential(credential);
}
```

### ۶. Reauth قبل از delete
```dart
Future<void> deleteAccount() async {
  final user = FirebaseAuth.instance.currentUser;
  if (user == null) return;

  // reauthenticate
  final credential = EmailAuthProvider.credential(
    email: user.email!,
    password: await promptForPassword(),
  );
  await user.reauthenticateWithCredential(credential);
  await user.delete();
}
```
