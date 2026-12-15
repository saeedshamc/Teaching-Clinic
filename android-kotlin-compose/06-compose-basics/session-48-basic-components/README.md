# جلسه ۴۸ — کامپوننت‌های پایه Compose

## اهداف یادگیری

- Material 3 components اصلی را بشناسید و استفاده کنید.
- `Text`، `Button`، `Icon`، `Card`، `Image` و `Surface` را بفهمید.
- `contentDescription` برای accessibility را استفاده کنید.
- `Modifier` زنجیره‌ای را درک کنید.

## پیش‌نیازها

- جلسهٔ ۴۷ کامل شده باشد.

## زمان پیشنهادی

۵۰ دقیقه.

---

## بخش ۱ — Text

```kotlin
Text("Hello World")
Text("Title", style = MaterialTheme.typography.headlineMedium)
Text("Body", style = MaterialTheme.typography.bodyLarge)
Text("Caption", style = MaterialTheme.typography.bodySmall)
Text(
    "Colored text",
    color = MaterialTheme.colorScheme.primary,
    fontWeight = FontWeight.Bold
)
```

### Typography

```kotlin
MaterialTheme.typography.displayLarge
MaterialTheme.typography.headlineLarge
MaterialTheme.typography.headlineMedium
MaterialTheme.typography.titleLarge
MaterialTheme.typography.bodyLarge
MaterialTheme.typography.bodyMedium
MaterialTheme.typography.bodySmall
MaterialTheme.typography.labelLarge
```

---

## بخش ۲ — Button

```kotlin
Button(onClick = { /* action */ }) {
    Text("Click me")
}

OutlinedButton(onClick = { }) {
    Text("Outlined")
}

TextButton(onClick = { }) {
    Text("Text only")
}

IconButton(onClick = { }) {
    Icon(Icons.Filled.Favorite, "Favorite")
}

FloatingActionButton(onClick = { }) {
    Icon(Icons.Filled.Add, "Add")
}
```

### Button با enabled

```kotlin
Button(onClick = { }, enabled = isValid) {
    Text("Submit")
}
```

---

## بخش ۳ — Icon و Image

### Icon (Material Icons)

```kotlin
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Favorite
import androidx.compose.material.icons.filled.Star

Icon(
    imageVector = Icons.Filled.Favorite,
    contentDescription = "Favorite",
    tint = MaterialTheme.colorScheme.error
)
```

برای icons بیشتر: `material-icons-extended` dependency اضافه کنید.

### Image

```kotlin
// از resource
Image(
    painter = painterResource(R.drawable.my_image),
    contentDescription = "Description"
)

// از URL — با Coil (فاز ۱۸)
```

---

## بخش ۴ — Card و Surface

```kotlin
Card(
    modifier = Modifier.padding(8.dp),
    elevation = CardDefaults.cardElevation(defaultElevation = 4.dp),
    onClick = { /* clickable card */ }
) {
    Column(modifier = Modifier.padding(16.dp)) {
        Text("Title", style = MaterialTheme.typography.titleMedium)
        Text("Content", style = MaterialTheme.typography.bodyMedium)
    }
}
```

`Surface` — container ساده‌تر با color و shape:

```kotlin
Surface(
    color = MaterialTheme.colorScheme.surfaceVariant,
    shape = RoundedCornerShape(12.dp)
) {
    Text("Surface content")
}
```

---

## بخش ۵ — Row و Column (مرور سریع)

```kotlin
Row(
    horizontalArrangement = Arrangement.spacedBy(8.dp),
    verticalAlignment = Alignment.CenterVertically
) {
    Icon(Icons.Filled.Star, "Star")
    Text("Item")
}

Column(
    verticalArrangement = Arrangement.spacedBy(4.dp)
) {
    Text("Line 1")
    Text("Line 2")
}
```

جزئیات بیشتر در جلسهٔ بعد (layouts).

---

## بخش ۶ — Accessibility

```kotlin
Icon(
    Icons.Filled.Favorite,
    contentDescription = "Add to favorites"  // برای TalkBack
)

Button(onClick = { }) {
    Text("Submit")
}
// Button به‌طور خودکار contentDescription دارد
```

برای clickable elementهای سفارشی:

```kotlin
Box(
    modifier = Modifier
        .clickable { /* action */ }
        .semantics { contentDescription = "Custom action" }
)
```

---

## بخش ۷ — Common Mistakes

| اشتباه | درست |
|---|---|
| forget `contentDescription` | برای Icon و Image همیشه بدهید |
| hardcoded text size | `MaterialTheme.typography` استفاده کنید |
| hardcoded color | `MaterialTheme.colorScheme` استفاده کنید |
| `Text` بدون style | style مناسب typography بدهید |
| `Button` بدون `enabled` state | برای فرم‌ها `enabled` را چک کنید |

---

## جمع‌بندی

در این جلسه Text، Button، Icon، Image، Card، Surface و accessibility را یاد گرفتید.

**جلسهٔ بعد:** `06-compose-basics/session-49-modifier/` — Modifier
