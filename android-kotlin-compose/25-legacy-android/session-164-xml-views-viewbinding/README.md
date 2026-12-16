# جلسهٔ ۱۶۴ — XML Views و ViewBinding (Legacy)

## اهداف یادگیری
- درک سیستم قدیمی UI اندروید: XML layout + findViewById
- فعال‌سازی و استفاده از ViewBinding برای type-safe access به viewها
- مقایسه با Compose و فهم migration path

## پیش‌نیازها
- آشنایی با Activity و lifecycle
- آشنایی با Kotlin

## مدت پیشنهادی: ۷۵ دقیقه

> ⚠️ **Legacy session** — این روش برای پروژه‌های جدید توصیه نمی‌شود؛ Compose جایگزین آن است. هدف: خواندن و migrate کردن کدهای قدیمی.

## مبحث ۱ — چرا XML Views منسوخ شدند؟

| XML Views (قدیمی) | Compose (مدرن) |
|---|---|
| UI در XML، منطق در Kotlin/Java | UI و state در یک composable |
| `findViewById` → NPE-prone | type-safe، compile-time checked |
| re-layout کل view hierarchy | recomposition دقیق |
| preview | `@Preview` فوری |

اما هنوز کدهای legacy زیادی با XML وجود دارد — باید بتوانید بخوانیدشان.

## مبحث ۲ — XML Layout

```xml
<!-- res/layout/activity_main.xml -->
<LinearLayout ...>
    <TextView android:id="@+id/titleText" ... />
    <EditText android:id="@+id/nameInput" ... />
    <Button android:id="@+id/saveButton" ... />
    <TextView android:id="@+id/resultText" ... />
</LinearLayout>
```

`android:id="@+id/..."` به هر view یک شناسه می‌دهد.

## مبحث ۳ — ViewBinding

فعال‌سازی در `build.gradle.kts`:

```kotlin
android {
    buildFeatures { viewBinding = true }
}
```

استفاده:

```kotlin
class MainActivity : AppCompatActivity() {
    private lateinit var binding: ActivityMainBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityMainBinding.inflate(layoutInflater)
        setContentView(binding.root)          // ← root همان LinearLayout است

        binding.saveButton.setOnClickListener {
            val name = binding.nameInput.text.toString()
            binding.resultText.text = "Hello, $name!"
        }
    }
}
```

`ActivityMainBinding` خودکار از روی `activity_main.xml` generate می‌شود — **بدون** `findViewById`، بدون cast، بدون null.

## مبحث ۴ — DataBinding در برابر ViewBinding

- **ViewBinding**: فقط type-safe view access — سبک و سریع
- **DataBinding**: علاوه بر آن، binding expression در XML (`android:text="@{user.name}"`) — سنگین‌تر، منسوخ‌تر

برای کدهای جدید حتی ViewBinding هم لازم نیست چون Compose هست.

## مبحث ۵ — چرا هنوز یاد بگیریم؟

- migrate کردن اپ‌های موجود به Compose نیازمند خواندن XML است
- بعضی viewهای سیستم (WebView، MapView قدیمی) هنوز XML می‌خواهند
- مصاحبه‌ها و کدهای legacy real-world

## اشتباهات رایج
- `findViewById` به‌جای ViewBinding در کد جدید
- فراموش کردن `setContentView(binding.root)`
- نگه‌داشتن reference به view بعد از `onDestroy` (memory leak)

## جمع‌بندی

در `project/solution` یک Activity با XML layout و ViewBinding کامل پیاده شده — `assembleDebug` موفق.

**جلسهٔ بعدی:** session-165 — Fragment و RecyclerView (Legacy)
