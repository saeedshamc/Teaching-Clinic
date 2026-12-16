# جلسه ۱۵۱ — Performance در Compose

## اهداف یادگیری

- Stability در Compose (چرا `val` data class مهم است).
- `key` در `LazyColumn` برای item identity.
- `derivedStateOf` برای state مشتق.
- `remember` برای محاسبات expensive.
- `graphicsLayer` برای انیمیشن بدون recomposition.
- Layout Inspector برای recomposition count.

## پیش‌نیازها

- آشنایی با State و Recomposition.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — Stability

Compose برای skip recomposition باید بداند آیا input تغییر کرده. Typeهای stable:

- Primitive types.
- `val`-only data class.
- `String`, `enum`.

```kotlin
data class StableItem(val id: Int, val title: String) // stable
```

اگر class `var` داشته باشد یا interface باشد، Compose نمی‌تواند stability را تضمین کند — `@Stable` annotation می‌تواند کمک کند.

---

## بخش ۲ — key در LazyColumn

```kotlin
LazyColumn {
    items(items, key = { it.id }) { item ->
        Row(item)
    }
}
```

بدون `key`، Compose با position کار می‌کند — reorder یا delete می‌تواند state اشتباه را به item اشتباه نسبت دهد.

---

## بخش ۳ — derivedStateOf

```kotlin
val filtered by remember(items, query) {
    derivedStateOf {
        items.filter { it.title.contains(query, ignoreCase = true) }
    }
}
```

`derivedStateOf` فقط وقتی recompute می‌کند که مقدار خوانده‌شده تغییر کند — نه هر recomposition.

---

## بخش ۴ — remember برای Expensive

```kotlin
val display = remember(item.id) { expensiveFormat(item) }
```

محاسبه فقط وقتی `item.id` تغییر کند تکرار می‌شود.

---

## بخش ۵ — graphicsLayer برای انیمیشن

```kotlin
// Bad: recomposition on every frame
Modifier.offset { IntOffset(x, y) }

// Good: graphics layer, no recomposition
Modifier.graphicsLayer { translationX = x }
```

`graphicsLayer` در render phase اجرا می‌شود — recomposition ایجاد نمی‌کند.

---

## بخش ۶ — Layout Inspector

- Show recomposition counts.
- Highlight composableهایی که recomposition می‌شوند.

برای دیدن کدام composableها unnecessarily recomposed می‌شوند.

---

## بخش ۷ — Common Mistakes

| اشتباه | درست |
|---|---|
| `var` در data class | `val` برای stability |
| بدون `key` در LazyColumn | `key = { it.id }` اضافه کنید |
| محاسبه در composition | `remember` یا `derivedStateOf` |
| `Modifier.offset` برای انیمیشن | `graphicsLayer` استفاده کنید |
| recomposition بدون دلیل | Layout Inspector بررسی کنید |

---

## جمع‌بندی

در این جلسه الگوهای performance در Compose را یاد گرفتید.

**جلسهٔ بعد:** `22-performance-and-optimization/session-152-performance-project/` — پروژه بهینه‌سازی
