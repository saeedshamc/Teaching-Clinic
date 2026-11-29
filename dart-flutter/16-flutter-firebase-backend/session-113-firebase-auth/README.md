# جلسه ۱۱۳ — Firebase Auth

## اهداف یادگیری
- Email/Password authentication
- Google Sign-In
- Anonymous auth
- `authStateChanges` stream برای reactive auth state
- مدیریت `UserCredential` و `FirebaseAuthException`
- Sign out و password reset

## پیش‌نیازها
- جلسه ۱۱۲ (Firebase setup)

## مدت زمان پیشنهادی
۶۰ دقیقه

## درس

### فعال‌سازی در Firebase Console
1. Firebase Console → Authentication → Get started
2. Email/Password را Enable کنید
3. برای Google Sign-In، provider را اضافه کنید و SHA-1 fingerprint را تنظیم کنید

### Email/Password
```dart
import 'package:firebase_auth/firebase_auth.dart';

final auth = FirebaseAuth.instance;

// Sign up
final cred = await auth.createUserWithEmailAndPassword(
  email: 'user@example.com',
  password: 'password123',
);

// Sign in
final cred = await auth.signInWithEmailAndPassword(
  email: 'user@example.com',
  password: 'password123',
);

// Sign out
await auth.signOut();

// Current user
final user = auth.currentUser; // null اگر login نیست
```

### Google Sign-In
```dart
import 'package:google_sign_in/google_sign_in.dart';

final googleSignIn = GoogleSignIn();

Future<UserCredential> signInWithGoogle() async {
  final googleUser = await googleSignIn.signIn();
  final googleAuth = await googleUser!.authentication;

  final credential = GoogleAuthProvider.credential(
    accessToken: googleAuth.accessToken,
    idToken: googleAuth.idToken,
  );

  return FirebaseAuth.instance.signInWithCredential(credential);
}
```

### Anonymous Auth
```dart
final cred = await auth.signInAnonymously;
// کاربر بدون email — بعداً می‌توانید account را link کنید
```

### Auth State Stream — reactive
```dart
StreamBuilder<User?>(
  stream: FirebaseAuth.instance.authStateChanges(),
  builder: (context, snapshot) {
    if (snapshot.connectionState == ConnectionState.waiting) {
      return const CircularProgressIndicator();
    }
    final user = snapshot.data;
    if (user == null) return LoginPage();
    return HomePage(user: user);
  },
)
```
این بهترین راه برای auth gate است — نیازی به manual state management نیست.

### مدیریت خطا
```dart
try {
  await auth.signInWithEmailAndPassword(email: email, password: pass);
} on FirebaseAuthException catch (e) {
  switch (e.code) {
    case 'user-not-found':
    case 'wrong-password':
      showError('ایمیل یا رمز اشتباه است');
    case 'email-already-in-use':
      showError('این ایمیل قبلاً ثبت شده');
    case 'weak-password':
      showError('رمز عبور ضعیف است');
    case 'invalid-email':
      showError('ایمیل نامعتبر است');
    default:
      showError('خطای ناشناخته: ${e.code}');
  }
}
```

## خطاهای رایج
- فراموش کردن `WidgetsFlutterBinding.ensureInitialized()` و `Firebase.initializeApp`
- Google Sign-In بدون SHA-1 fingerprint → `sign_in_failed`
- `currentUser` را در ابتدای اپ چک کردن قبل از `authStateChanges` → ممکن است null باشد حتی اگر session هست
- ذخیرهٔ password در plain text → Firebase خودش hash می‌کند، شما نباید ذخیره کنید

## کد این جلسه
`lib/main.dart` یک Auth gate با email/password + Google sign-in + authStateChanges stream می‌سازد.

## جمع‌بندی
- `FirebaseAuth.instance` برای همهٔ عملیات
- `authStateChanges()` برای reactive auth state
- `FirebaseAuthException.code` برای مدیریت خطای دقیق
- Google Sign-In نیاز به SHA-1 در Firebase console دارد

**جلسه بعد:** جلسه ۱۱۴ — Firestore: database ابری NoSQL.
