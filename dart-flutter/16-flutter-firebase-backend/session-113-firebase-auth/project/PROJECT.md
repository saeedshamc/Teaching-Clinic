# پروژه جلسه ۱۱۳ — Firebase Auth App

## صورت پروژه
یک اپ auth کامل بسازید:
1. Login/Signup با email/password
2. Google Sign-In
3. Anonymous sign-in
4. Auth gate با `authStateChanges`
5. Profile page با `displayName`, `email`, `photoURL`
6. Sign out
7. Password reset email
8. Error handling با پیام فارسی

## نکات
- `FirebaseAuth.instance` را یک بار در State نگه دارید
- `authStateChanges` را در root widget استفاده کنید
- برای Google Sign-In باید SHA-1 در Firebase console باشد
