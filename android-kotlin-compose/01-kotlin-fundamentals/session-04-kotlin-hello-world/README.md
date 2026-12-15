# جلسه ۴ — اولین برنامه Kotlin

## اهداف یادگیری

- ساختار یک فایل Kotlin و تابع `main` را بشناسید.
- `println` و خروجی کنسول را استفاده کنید.
- کامپایل و اجرای Kotlin با `kotlinc` و Gradle را مقایسه کنید.
- تفاوت Kotlin با Java را در سطح syntax ببینید.

## پیش‌نیازها

- جلسهٔ ۳ (اولین پروژه) کامل شده باشد.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — ساختار فایل Kotlin

هر فایل `.kt` می‌تواند شامل توابع top-level، کلاس‌ها و objectها باشد. ساده‌ترین برنامه:

```kotlin
fun main() {
    println("Hello, World!")
}
```

- `fun` → تعریف تابع
- `main` → نقطهٔ ورود برنامه (معادل `public static void main(String[] args)` در Java)
- `{ }` → بدنهٔ تابع
- `println(...)` → چاپ در کنسول

### مقایسه با Java

```java
// Java
public class Hello {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}
```

```kotlin
// Kotlin — بدون کلاس، بدون public static، بدون ;
fun main() {
    println("Hello, World!")
}
```

---

## بخش ۲ — کامپایل و اجرا

### با kotlinc (سریع، برای تست)

```bash
kotlinc Main.kt -include-runtime -d hello.jar
java -jar hello.jar
```

### با Gradle (پروژهٔ واقعی)

```bash
./gradlew run    # یا در Android Studio دکمهٔ Run
```

---

## بخش ۳ — println و خروجی

```kotlin
fun main() {
    println("Hello")           // چاپ + خط جدید
    print("No newline")        // بدون خط جدید
    println()                  // فقط خط جدید
}
```

خروجی:
```
Hello
No newline
```

---

## بخش ۴ — کامنت‌ها

```kotlin
// کامنت تک‌خطی

/*
   کامنت چندخطی
   می‌تواند چند خط باشد
*/

/**
 * KDoc — مستندات برای توابع و کلاس‌ها
 * @param name نام کاربر
 */
fun greet(name: String) {
    println("Hi $name")
}
```

---

## بخش ۵ — چند فایل و پکیج

```
src/
└── main/kotlin/
    └── com/example/app/
        ├── Main.kt       // fun main
        └── Utils.kt       // توابع کمکی
```

`package com.example.app` در ابتدای فایل — نام‌گذاری پکیج با دامنهٔ شما (مثل `com.example`).

---

## اشتباهات رایج

| اشتباه | درست |
|---|---|
| `println("Hello");` | `println("Hello")` — semicolon اختیاری است |
| `public fun main()` | `fun main()` — public پیش‌فرض است |
| `class Main { fun main() {} }` | `fun main()` top-level کافی است |
| `System.out.println(...)` | `println(...)` |

---

## جمع‌بندی

در این جلسه اولین برنامهٔ Kotlin را نوشتید، `main` و `println` را شناختید و دو روش کامپایل (kotlinc و Gradle) را دیدید.

**جلسهٔ بعد:** `01-kotlin-fundamentals/session-05-variables-and-types/` — متغیرها و انواع داده
