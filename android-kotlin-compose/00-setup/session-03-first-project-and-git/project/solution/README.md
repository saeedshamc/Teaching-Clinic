# راه‌حل پروژه جلسه ۳

## پروژه Kotlin/JVM

از `src/hello-kotlin/` به‌عنوان مرجع استفاده کنید یا در Android Studio بسازید. `Main.kt` نهایی:

```kotlin
fun main() {
    val name = "Saeed"
    println("Hello, $name! Welcome to Kotlin.")
}
```

## Git

```bash
git init
git config user.name "Your Name"
git config user.email "you@example.com"
cp src/.gitignore.example .gitignore   # یا محتوای آن را در .gitignore بگذارید
git add .
git commit -m "chore: initial project setup"
git remote add origin https://github.com/<user>/<repo>.git
git push -u origin main
```

## بررسی

- `git status` باید فقط فایل‌های سورس را نشان دهد.
- روی GitHub نباید `local.properties` یا `app/build/` دیده شود.
