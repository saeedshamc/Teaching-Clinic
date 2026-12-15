# جلسه ۸۴ — Canvas و Custom Drawing

## اهداف یادگیری

- `Canvas` composable را بشناسید.
- `DrawScope` functions را برای drawing استفاده کنید.
- `Path` برای custom shapes بسازید.
- Custom drawing با `DrawScope` extension functions.

## پیش‌نیازها

- جلسهٔ ۸۳ کامل شده باشد.
- مبانی Compose را بشناسید.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — Canvas Composable

`Canvas` یک composable است که به شما `DrawScope` می‌دهد:

```kotlin
Canvas(
    modifier = Modifier
        .fillMaxWidth()
        .height(200.dp)
) {
    // DrawScope functions
    drawRect(color = Color.LightGray)
    drawCircle(color = Color.Blue, radius = 40.dp.toPx(), center = Offset(100.dp.toPx(), 80.dp.toPx()))
    drawLine(color = Color.Green, start = Offset(50.dp.toPx(), 150.dp.toPx()), end = Offset(300.dp.toPx(), 150.dp.toPx()), strokeWidth = 5.dp.toPx())
}
```

### DrawScope Properties

| Property | کاربرد |
|---|---|
| `size` | Canvas size |
| `center` | Canvas center |
| `drawRect()` | Rectangle |
| `drawCircle()` | Circle |
| `drawLine()` | Line |
| `drawPath()` | Custom path |
| `drawImage()` | Image |
| `drawText()` | Text |

---

## بخش ۲ — Basic Shapes

### Rectangle

```kotlin
drawRect(
    color = Color.Red,
    topLeft = Offset(50.dp.toPx(), 50.dp.toPx()),
    size = Size(100.dp.toPx(), 80.dp.toPx())
)
```

### Circle

```kotlin
drawCircle(
    color = Color.Blue,
    radius = 40.dp.toPx(),
    center = Offset(100.dp.toPx(), 80.dp.toPx())
)
```

### Line

```kotlin
drawLine(
    color = Color.Green,
    start = Offset(50.dp.toPx(), 150.dp.toPx()),
    end = Offset(300.dp.toPx(), 150.dp.toPx()),
    strokeWidth = 5.dp.toPx()
)
```

---

## بخش ۳ — Path برای Custom Shapes

```kotlin
val path = Path().apply {
    moveTo(350.dp.toPx(), 50.dp.toPx())
    lineTo(400.dp.toPx(), 150.dp.toPx())
    lineTo(300.dp.toPx(), 150.dp.toPx())
    close()
}
drawPath(path, color = Color.Yellow)
```

### Path Methods

| Method | کاربرد |
|---|---|
| `moveTo(x, y)` | Move to point |
| `lineTo(x, y)` | Line to point |
| `quadraticBezierTo()` | Quadratic curve |
| `cubicTo()` | Cubic curve |
| `arcTo()` | Arc |
| `close()` | Close path |

---

## بخش ۴ — Custom DrawScope Extensions

```kotlin
fun DrawScope.drawCustomWave() {
    val path = Path().apply {
        moveTo(0f, size.height / 2)
        for (x in 0..size.width.toInt() step 10) {
            val y = size.height / 2 + kotlin.math.sin(x * 0.05f) * 30
            lineTo(x.toFloat(), y)
        }
    }
    drawPath(path, color = Color.Magenta, style = Stroke(width = 4.dp.toPx()))
}

Canvas(modifier = Modifier.fillMaxWidth().height(150.dp)) {
    drawCustomWave()
}
```

---

## بخش ۵ — Common Mistakes

| اشتباه | درست |
|---|---|
| forget `toPx()` برای dp | `dp.toPx()` برای conversion |
| heavy work در DrawScope | drawing را simple نگه دارید |
| forget `close()` برای path | `close()` برای closed shapes |
| Canvas بدون size | `Modifier.size()` یا `fillMaxSize()` |
| draw در composable body | draw در `Canvas` block |

---

## جمع‌بندی

در این جلسه `Canvas`، `DrawScope`، basic shapes، `Path` و custom drawing را یاد گرفتید.

**جلسهٔ بعد:** `11-compose-animation-graphics/session-85-infinite-transitions/` — Infinite Transitions
