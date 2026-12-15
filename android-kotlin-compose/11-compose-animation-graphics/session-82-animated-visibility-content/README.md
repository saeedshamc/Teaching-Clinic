# جلسه ۸۲ — AnimatedVisibility و AnimatedContent

## اهداف یادگیری

- `AnimatedVisibility` را برای show/hide animations بشناسید.
- `AnimatedContent` را برای content switching استفاده کنید.
- Enter/exit transitions را ترکیب کنید.
- Page transitions با slide animations بسازید.

## پیش‌نیازها

- جلسهٔ ۸۱ کامل شده باشد.
- `animate*AsState` را بشناسید.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — AnimatedVisibility

`AnimatedVisibility` وقتی `visible` تغییر می‌کند، content را با enter/exit transitions نمایش/مخفی می‌کند:

```kotlin
var visible by remember { mutableStateOf(false) }

AnimatedVisibility(
    visible = visible,
    enter = fadeIn() + expandVertically() + slideInHorizontally { it / 2 },
    exit = fadeOut() + shrinkVertically() + slideOutHorizontally { -it / 2 }
) {
    Surface(
        modifier = Modifier.fillMaxWidth().padding(16.dp),
        color = MaterialTheme.colorScheme.primaryContainer
    ) {
        Text("This content animates!", modifier = Modifier.padding(16.dp))
    }
}
```

### Enter/Exit Transitions

| Enter | Exit |
|---|---|
| `fadeIn()` | `fadeOut()` |
| `expandVertically()` | `shrinkVertically()` |
| `expandHorizontally()` | `shrinkHorizontally()` |
| `slideInVertically { }` | `slideOutVertically { }` |
| `slideInHorizontally { }` | `slideOutHorizontally { }` |

---

## بخش ۲ — AnimatedContent

`AnimatedContent` وقتی target state تغییر می‌کند، محتوای قدیمی را با transition خارج و جدید را وارد می‌کند:

```kotlin
var page by remember { mutableIntStateOf(0) }

AnimatedContent(
    targetState = page,
    transitionSpec = {
        if (targetState > initialState) {
            slideInHorizontally { it } togetherWith slideOutHorizontally { -it }
        } else {
            slideInHorizontally { -it } togetherWith slideOutHorizontally { it }
        }
    },
    label = "page"
) { currentPage ->
    Surface(
        modifier = Modifier.fillMaxWidth().padding(16.dp),
        color = MaterialTheme.colorScheme.secondaryContainer
    ) {
        Text("Page $currentPage", modifier = Modifier.padding(16.dp))
    }
}
```

### transitionSpec

```kotlin
transitionSpec = {
    // enter transition for new content
    // togetherWith
    // exit transition for old content
}
```

---

## بخش ۳ — Combined Transitions

```kotlin
enter = fadeIn() + expandVertically() + slideInHorizontally { it / 2 }
exit = fadeOut() + shrinkVertically() + slideOutHorizontally { -it / 2 }
```

### با spring

```kotlin
enter = fadeIn(animationSpec = spring()) + expandVertically(animationSpec = spring())
```

---

## بخش ۴ — Common Mistakes

| اشتباه | درست |
|---|---|
| forget `label` | همیشه label برای debugging |
| heavy content در AnimatedVisibility | content را simple نگه دارید |
| transition بدون `togetherWith` | `togetherWith` برای enter+exit |
| AnimatedContent بدون `targetState` | `targetState` را مشخص کنید |
| forget `ExperimentalAnimationApi` | `@OptIn` اضافه کنید |

---

## جمع‌بندی

در این جلسه `AnimatedVisibility`، `AnimatedContent`، enter/exit transitions و combined animations را یاد گرفتید.

**جلسهٔ بعد:** `11-compose-animation-graphics/session-83-gestures/` — Gestureها
