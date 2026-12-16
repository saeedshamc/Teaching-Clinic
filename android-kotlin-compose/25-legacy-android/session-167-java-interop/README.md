# جلسهٔ ۱۶۷ — Java Interop

## اهداف یادگیری
- استفاده از کلاس‌های Java در Kotlin بدون تغییر
- نگاشت خودکار getter/setter به property در Kotlin
- `@JvmStatic`، `@JvmOverloads`، `@JvmField` برای کنترل interoperability
- platform types (`String!`) و null-safety در مرز Java/Kotlin

## پیش‌نیازها
- Kotlin fundamentals
- آشنایی با Java syntax پایه

## مدت پیشنهادی: ۷۵ دقیقه

## مبحث ۱ — Kotlin و Java در یک پروژه

Kotlin و Java در یک ماژول Gradle با هم compile می‌شوند — نیازی به جدا کردن نیست. فایل‌های `.java` و `.kt` در یک `sourceSet` زندگی می‌کنند.

```text
app/src/main/java/com/example/legacy/
├── PatientRepository.java   ← legacy Java
└── MainActivity.kt          ← Kotlin جدید
```

## مبحث ۲ — نگاشت خودکار

| Java | Kotlin می‌بیند |
|---|---|
| `getName()` / `setName()` | `name` property |
| `List<String>` | `MutableList`/`List` — platform type |
| static method | companion-like call |
| `String` (no annotation) | `String!` — ممکن است null باشد |

```kotlin
val repo = PatientRepository()      // Java class در Kotlin
val clinic = repo.clinicName         // getClinicName() → property
repo.clinicName = "New"              // setClinicName() → property
PatientRepository.formatPatient(...) // static → object-like call
```

## مبحث ۳ — Platform Types و Null Safety

Java annotation ندارد → Kotlin نمی‌داند null می‌شود یا نه:

```java
public String getName() { return null; }  // Java
```
```kotlin
val name = javaObj.name   // type: String! — Kotlin اجازه می‌دهد null فرض کنی
```

**قانون:** برای Java interop همیشه null-check کن یا `@Nullable`/`@NonNull` (JetBrains/AndroidX) روی Java class بگذار.

## مبحث ۴ — Annotationهای interop

```kotlin
class Utils {
    companion object {
        @JvmStatic fun create() = Utils()        // Java: Utils.create()
        @JvmField val TAG = "Utils"               // Java: Utils.TAG (بدون getter)
    }

    @JvmOverloads fun greet(name: String = "User") { }  // Java: greet(), greet("x")
}
```

- `@JvmStatic` — متد static واقعی در bytecode برای Java
- `@JvmField` — فیلد public بدون getter/setter
- `@JvmOverloads` — overloadهای Java-friendly برای default params
- `@Throws(IOException::class)` — checked exception برای Java caller

## مبحث ۵ — SAM Conversion

Java interface با یک متد → lambda در Kotlin:

```java
public interface Callback { void onResult(String data); }
```
```kotlin
repo.fetch(object : Callback { override fun onResult(d: String) {} })
// یا SAM conversion:
repo.fetch { data -> /* lambda */ }
```

## اشتباهات رایج
- فرض کردن Java return value non-null بدون بررسی
- `!!` روی Java interop — crash محتمل
- استفاده از `var` در Java getter/setter pair به‌جای Kotlin property

## جمع‌بندی

`project/solution` یک `PatientRepository.java` legacy را از Kotlin Compose صدا می‌زند — `assembleDebug` موفق.

**جلسهٔ بعدی:** session-168 — Compose Interop (AndroidView/ComposeView)
