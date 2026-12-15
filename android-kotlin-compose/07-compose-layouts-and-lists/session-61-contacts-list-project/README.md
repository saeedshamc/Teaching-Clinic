# جلسه ۶۱ — پروژه Contacts App

## اهداف یادگیری

- همهٔ مفاهیم فاز ۶ (Layoutها و لیست‌ها) را در یک پروژهٔ واقعی ترکیب کنید.
- یک اپ Contacts با search، avatar و lazy list بسازید.
- Scaffold، TopAppBar و LazyColumn را با هم استفاده کنید.
- Performance best practices را در عمل ببینید.

## پیش‌نیازها

- جلسات ۵۴ تا ۶۰ کامل شده باشند.

## زمان پیشنهادی

۹۰ دقیقه.

---

## بخش ۱ — مشخصات پروژه

یک **Contacts App** با این قابلیت‌ها:

1. لیست مخاطبین با `LazyColumn`
2. Search bar برای فیلتر
3. Avatar با initial letter
4. Scaffold با TopAppBar
5. `key` و `contentType` برای performance
6. `derivedStateOf` برای search filtering

---

## بخش ۲ — پیاده‌سازی

کد کامل در `src/MainActivity.kt` موجود است — شامل:

- `Contact` data class با `@Immutable`
- `ContactsApp` با Scaffold و TopAppBar
- `ContactRow` با avatar و name/phone
- `searchQuery` با `derivedStateOf` برای filtering
- `LazyColumn` با `key` و `contentType`

### اجرا

```bash
./gradlew assembleDebug
./gradlew installDebug
```

---

## بخش ۳ — چه چیزی یاد گرفتیم

- `LazyColumn` با `key` و `contentType`
- `derivedStateOf` برای computed filtering
- `Scaffold` با `TopAppBar`
- `@Immutable` برای data classes
- `rememberLazyListState` برای scroll state
- `CircleShape` برای avatar
- `OutlinedTextField` برای search

---

## بخش ۴ — گام‌های بعدی

- Navigation Compose برای multi-screen (فاز ۱۰)
- ViewModel برای state management (فاز ۱۳)
- Room برای persistence (فاز ۱۶)
- Contacts API برای real data (فاز ۱۸)

---

## جمع‌بندی

این پروژه فاز ۶ (Layoutها و لیست‌ها) را جمع‌بندی می‌کند — همهٔ مفاهیم در یک اپ واقعی.

**فاز بعدی:** فاز ۷ — تم و State/Side-Effects (جلسات ۶۲–۷۴)
