# جلسه ۴۴ — Process و Task Model

## اهداف یادگیری

- Process model در Android را بفهمید.
- Task stack و Activity stack را بشناسید.
- launchMode را استفاده کنید.
- `android:taskAffinity` و `allowTaskReparenting` را درک کنید.
- Process lifecycle و importance را بفهمید.

## پیش‌نیازها

- جلسهٔ ۴۳ کامل شده باشد.

## زمان پیشنهادی

۵۰ دقیقه.

---

## بخش ۱ — Process Model

هر اپ Android یک process جداگانه دارد:

```
App A (PID 1001)
App B (PID 1002)
System (PID 1000)
```

هر process:
- یک user ID جداگانه دارد
- یک Dalvik/ART instance دارد
- یک main thread دارد (UI thread)

### Process Importance

Android processها را بر اساس importance مرتب می‌کند:

1. **Foreground** — Activity در foreground
2. **Visible** — Activity در حال نمایش ولی نه در focus
3. **Service** — Service در حال اجرا
4. **Background** — Activity در پس‌زمینه
5. **Empty** — فقط cached

وقتی حافظه کم شود، processهای کم‌اهمیت اول کشته می‌شوند.

---

## بخش ۲ — Task Model

### Task چیست؟

یک Task یک stack از Activityهاست که کاربر تجربه می‌کند:

```
Task: [MainActivity, DetailActivity, SettingsActivity]
```

وقتی کاربر Home را می‌زند، Task در background می‌رود ولی stack حفظ می‌شود.

### Back Stack

```
MainActivity → DetailActivity → SettingsActivity
```

Back button → SettingsActivity destroy → DetailActivity resume.

---

## بخش ۳ — launchMode

```xml
<activity
    android:name=".DetailActivity"
    android:launchMode="singleTop" />
```

| launchMode | رفتار |
|---|---|
| `standard` | همیشه instance جدید (default) |
| `singleTop` | اگر در top است reuse شود |
| `singleTask` | فقط یک instance در task — روی root |
| `singleInstance` | فقط یک instance در کل سیستم |

### singleTop مثال

```
MainActivity → DetailActivity → DetailActivity (new instance)
```

با `singleTop`:

```
MainActivity → DetailActivity → DetailActivity (reused)
```

---

## بخش ۴ — taskAffinity

`taskAffinity` مشخص می‌کند Activity به کدام task تعلق دارد:

```xml
<activity
    android:name=".SettingsActivity"
    android:taskAffinity="com.example.settings" />
```

اگر `taskAffinity` با package name اپ متفاوت باشد، Activity در task جداگانه قرار می‌گیرد.

### allowTaskReparenting

```xml
<activity
    android:name=".DetailActivity"
    android:allowTaskReparenting="true" />
```

وقتی task affinity عوض شود، Activity به task جدید منتقل می‌شود.

---

## بخش ۵ — FLAG_ACTIVITY در Intent

```kotlin
val intent = Intent(this, DetailActivity::class.java)
intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
intent.addFlags(Intent.FLAG_ACTIVITY_CLEAR_TOP)
startActivity(intent)
```

| Flag | رفتار |
|---|---|
| `FLAG_ACTIVITY_NEW_TASK` | در task جدید باز شود |
| `FLAG_ACTIVITY_CLEAR_TOP` | Activityهای بالای آن destroy شوند |
| `FLAG_ACTIVITY_SINGLE_TOP` | اگر در top است reuse شود |
| `FLAG_ACTIVITY_CLEAR_TASK` | task را پاک کند |
| `FLAG_ACTIVITY_NO_HISTORY` | در history ذخیره نشود |

---

## بخش ۶ — Process Lifecycle در عمل

### Scenario: کاربر Home می‌زند

```
MainActivity (foreground) → Home → MainActivity (background/stopped)
```

Process در background می‌ماند ولی ممکن است کشته شود.

### Scenario: کاربر اپ را باز می‌کند

```
MainActivity (stopped) → onRestart → onStart → onResume
```

اگر process کشته شده باشد:

```
Process killed → onCreate با savedInstanceState → onStart → onResume
```

---

## بخش ۷ — Common Mistakes

| اشتباه | درست |
|---|---|
| `standard` launchMode برای همه | `singleTop` یا `singleTask` برایnavigation |
| فراموش کردن `taskAffinity` | برای activities که باید در task جدا باشند |
| `FLAG_ACTIVITY_NEW_TASK` بدون دلیل | فقط وقتی لازم است |
| assuming process همیشه زنده است | process ممکن است کشته شود — state را save کنید |
| کار طولانی در main thread | Coroutine در background thread |

---

## جمع‌بندی

در این جلسه process model، task stack، launchMode و intent flags را یاد گرفتید.

**جلسهٔ بعد:** `05-android-fundamentals/session-45-debugging-and-logcat/` — دیباگ و Logcat
