# جلسه ۱۵۰ — R8 و ProGuard

## اهداف یادگیری

- R8 برای minification، shrinking و obfuscation.
- `isMinifyEnabled` و `isShrinkResources`.
- `proguard-rules.pro` برای keep rules.
- `mapping.txt` برای deobfuscation.
- keep rules.

## پیش‌نیازها

- آشنایی با release build.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — R8 چیست؟

R8 سه کار می‌کند:

1. **Minify**: حذف کدهای بلااستفاده.
2. **Shrink**: حذف resourceهای بلااستفاده.
3. **Obfuscate**: تغییر نام classها برای محافظت.

---

## بخش ۲ — Enable

```kotlin
buildTypes {
    release {
        isMinifyEnabled = true
        isShrinkResources = true
        proguardFiles(
            getDefaultProguardFile("proguard-android-optimize.txt"),
            "proguard-rules.pro"
        )
    }
}
```

---

## بخش ۳ — proguard-rules.pro

```proguard
# Keep model classes for serialization
-keep class com.example.template.PatientModel { *; }
-keepclassmembers class com.example.template.PatientModel { *; }

# kotlinx.serialization
-keepattributes *Annotation*, Signature, InnerClasses, EnclosingMethod
-dontnote kotlinx.serialization.**

# Enum values
-keepclassmembers enum * {
    public static **[] values();
    public static ** valueOf(java.lang.String);
}
```

---

## بخش ۴ — چه زمانی Keep لازم است؟

| مورد | دلیل |
|---|---|
| Reflection | class names به‌صورت string استفاده می‌شوند |
| Serialization | generated serializers |
| JNI | native method names |
| Framework callbacks | Activity/Service names در Manifest |
| Enum `valueOf` | name-based lookup |

---

## بخش ۵ — mapping.txt

بعد از build:

```
app/build/outputs/mapping/release/mapping.txt
app/build/outputs/mapping/release/seeds.txt
app/build/outputs/mapping/release/usage.txt
```

- `mapping.txt`: original → obfuscated names.
- برای Crashlytics deobfuscation upload کنید.

---

## بخش ۶ — Common Mistakes

| اشتباه | درست |
|---|---|
| بدون تست release | همیشه release را تست کنید |
| `-keep class *` | فقط classهای لازم را keep کنید |
| mapping.txt را گم کنید | برای crash deobfuscation لازم است |
| `isMinifyEnabled` بدون rules | ابتدا rules را بررسی کنید |
| ProGuard به‌جای R8 | R8 جایگزین است — `proguard-android-optimize.txt` |

---

## جمع‌بندی

در این جلسه R8 و ProGuard را یاد گرفتید.

**جلسهٔ بعد:** `22-performance-and-optimization/session-151-compose-performance/` — Performance در Compose
