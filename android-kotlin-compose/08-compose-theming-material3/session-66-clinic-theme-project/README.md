# جلسه ۶۶ — پروژه تم کلینیک

## اهداف یادگیری

- همهٔ مفاهیم فاز ۸ (Theming) را در یک پروژهٔ واقعی ترکیب کنید.
- یک اپ Clinic با Material 3 theme سفارشی بسازید.
- Light و Dark color schemes را پیاده کنید.
- Components را با theme colors بسازید.

## پیش‌نیازها

- جلسات ۶۲ تا ۶۵ کامل شده باشند.

## زمان پیشنهادی

۹۰ دقیقه.

---

## بخش ۱ — مشخصات پروژه

یک **Clinic App** با این قابلیت‌ها:

1. Material 3 theme با رنگ‌های medical (teal/green)
2. Light و Dark color schemes
3. Welcome card با patient info
4. Quick action cards
5. CTA buttons با theme colors
6. Scaffold با TopAppBar

---

## بخش ۲ — پیاده‌سازی

کد کامل در `src/MainActivity.kt` موجود است — شامل:

- `LightColors` و `DarkColors` برای light/dark themes
- `ClinicTheme` composable با `isSystemInDarkTheme`
- `ClinicApp` با Scaffold و TopAppBar
- `QuickActionCard` برای action buttons
- رنگ‌های medical (teal `#006874`)

### اجرا

```bash
./gradlew assembleDebug
./gradlew installDebug
```

### Dark Mode

روی emulator: Settings → Display → Dark theme → On

---

## بخش ۳ — چه چیزی یاد گرفتیم

- `lightColorScheme` و `darkColorScheme`
- `isSystemInDarkTheme`
- `MaterialTheme.colorScheme.*` برای colors
- `CardDefaults.cardColors` برای custom card colors
- `ButtonDefaults.buttonColors` برای custom button colors
- `CircleShape` برای avatar
- `Scaffold` با `TopAppBar`

---

## بخش ۴ — گام‌های بعدی

- Dynamic Color (Material You) — session 63
- RTL/Persian support — session 64
- Typography customization — session 65
- Navigation برای multi-screen — فاز ۱۰

---

## جمع‌بندی

این پروژه ماژول ۸ (Theming) را جمع‌بندی می‌کند — همهٔ مفاهیم در یک اپ واقعی.

**جلسهٔ بعد:** `08-compose-theming-material3/session-67-theming-best-practices/` — بهترین‌رویه‌های Theming
