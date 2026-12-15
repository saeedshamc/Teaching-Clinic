# جلسه ۴۹ — Modifier

## اهداف یادگیری

- Modifier را بفهمید — چه هست و چگونه کار می‌کند.
- modifierهای رایج را استفاده کنید (size, padding, background, clip).
- ترتیب modifierها را درک کنید — چرا مهم است.
- `Modifier` chain را بنویسید.
- Custom modifier بسازید.

## پیش‌نیازها

- جلسهٔ ۴۸ کامل شده باشد.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — Modifier چیست؟

`Modifier` یک chain از instructions است که به composable می‌گوید چگونه render و layout شود:

```kotlin
Text(
    "Hello",
    modifier = Modifier
        .padding(16.dp)
        .background(Color.Blue)
        .size(100.dp)
)
```

ترتیب مهم است — modifierها از بیرون به داخل اعمال می‌شوند.

---

## بخش ۲ — modifierهای رایج

### Size و Padding

```kotlin
Modifier.size(100.dp)              // width و height هر دو 100dp
Modifier.width(100.dp)            // فقط width
Modifier.height(50.dp)            // فقط height
Modifier.fillMaxWidth()           // کل width والد
Modifier.fillMaxHeight()          // کل height والد
Modifier.fillMaxSize()            // کل size والد
Modifier.padding(16.dp)           // padding همه‌طرف
Modifier.padding(horizontal = 16.dp, vertical = 8.dp)
```

### Background و Border

```kotlin
Modifier.background(Color.Red)
Modifier.background(Color.Red, RoundedCornerShape(8.dp))
Modifier.border(2.dp, Color.Blue, RoundedCornerShape(8.dp))
```

### Clip و Shape

```kotlin
Modifier.clip(RoundedCornerShape(16.dp))
Modifier.clip(CircleShape)
Modifier.clip(RectangleShape)
```

### Alignment

```kotlin
// در Box
Box(modifier = Modifier.fillMaxSize()) {
    Text("Center", modifier = Modifier.align(Alignment.Center))
    Text("TopStart", modifier = Modifier.align(Alignment.TopStart))
}
```

---

## بخش ۳ — ترتیب Modifier مهم است

```kotlin
// BAD — padding داخل background
Modifier
    .background(Color.Red)
    .padding(16.dp)
// نتیجه: padding داخل رنگ قرمز است

// GOOD — padding خارج background
Modifier
    .padding(16.dp)
    .background(Color.Red)
// نتیجه: padding بیرون رنگ قرمز است
```

### قانون کلی

- `padding` قبل از `background` → padding بیرون رنگ
- `background` قبل از `padding` → padding داخل رنگ
- `clip` قبل از `background` → background داخل shape clip می‌شود

---

## بخش ۴ — Modifier زنجیره‌ای

```kotlin
modifier = Modifier
    .fillMaxWidth()
    .height(80.dp)
    .padding(horizontal = 16.dp)
    .background(MaterialTheme.colorScheme.surfaceVariant)
    .clip(RoundedCornerShape(12.dp))
    .padding(16.dp)
```

هر modifier یک لایه اضافه می‌کند — مثل onion layers.

---

## بخش ۵ — Custom Modifier

```kotlin
fun Modifier.cardStyle(): Modifier = this
    .fillMaxWidth()
    .padding(8.dp)
    .background(Color.White, RoundedCornerShape(12.dp))
    .padding(16.dp)

// استفاده
Text("Card", modifier = Modifier.cardStyle())
```

یا با `composed`:

```kotlin
fun Modifier.clickableWithRipple(onClick: () -> Unit): Modifier = composed {
    clickable { onClick() }
        .indication(LocalIndication.current)
}
```

---

## بخش ۶ — Modifier در Composable Signature

```kotlin
@Composable
fun MyCard(
    title: String,
    modifier: Modifier = Modifier  // همیشه default داشته باشد
) {
    Card(modifier = modifier) {
        Text(title)
    }
}
```

### چرا default Modifier؟

- composable caller می‌تواند modifier پاس دهد یا ندهد
- بدون default، caller مجبور به پاس دادن است
- `Modifier` خالی هیچ تغییری ایجاد نمی‌کند

---

## بخش ۷ — Layout Modifier vs Draw Modifier

### Layout Modifier

تغییر size یا position:

```kotlin
Modifier.size(100.dp)
Modifier.padding(16.dp)
Modifier.fillMaxWidth()
```

### Draw Modifier

تغییر visual بدون تغییر layout:

```kotlin
Modifier.background(Color.Red)
Modifier.border(1.dp, Color.Blue)
Modifier.alpha(0.5f)
Modifier.blur(4.dp)
```

---

## بخش ۸ — Common Mistakes

| اشتباه | درست |
|---|---|
| ترتیب اشتباه modifier | padding → background → clip |
| فراموش کردن `Modifier` default در signature | همیشه `modifier: Modifier = Modifier` |
| `Modifier` در composable بدون parameter | به composable خودتان modifier بدهید |
| hardcoded size | `MaterialTheme.spacing` یا `dimensionResource` |
| `weight` در Row/Column | فقط در RowScope/ColumnScope کار می‌کند |

---

## جمع‌بندی

در این جلسه Modifier، ترتیب modifierها، custom modifier و layout vs draw modifier را یاد گرفتید.

**جلسهٔ بعد:** `06-compose-basics/session-50-recomposition-deep/` — Recomposition عمیق و Stability
