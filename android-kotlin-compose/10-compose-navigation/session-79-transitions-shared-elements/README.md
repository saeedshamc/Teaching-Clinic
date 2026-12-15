# جلسه ۷۹ — Transition و Shared Element

## اهداف یادگیری

- `AnimatedContent` را برای content transitions بشناسید.
- `fadeIn`/`fadeOut` و `slideIn`/`slideOut` را استفاده کنید.
- `SharedTransitionLayout` و shared element transitions را درک کنید.
- Custom transition specs با spring بسازید.

## پیش‌نیازها

- جلسهٔ ۷۸ کامل شده باشد.
- Type-safe navigation را بشناسید.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — AnimatedContent

`AnimatedContent` وقتی target state تغییر می‌کند، محتوای قدیمی را با transition خارج و جدید را وارد می‌کند:

```kotlin
var expanded by remember { mutableStateOf(false) }

AnimatedContent(
    targetState = expanded,
    transitionSpec = {
        if (targetState) {
            slideInVertically { it } togetherWith fadeOut()
        } else {
            slideInVertically { -it } togetherWith fadeOut()
        }
    },
    label = "detail"
) { isExpanded ->
    if (isExpanded) {
        ExpandedContent()
    } else {
        CollapsedContent()
    }
}
```

---

## بخش ۲ — Basic Transitions

| Transition | کاربرد |
|---|---|
| `fadeIn()` / `fadeOut()` | محو شدن |
| `slideInHorizontally { }` / `slideOutHorizontally { }` | لغزش افقی |
| `slideInVertically { }` / `slideOutVertically { }` | لغزش عمودی |
| `scaleIn()` / `scaleOut()` | بزرگ/کوچک شدن |
| `expandVertically()` / `shrinkVertically()` | باز/بسته شدن عمودی |

### ترکیب با togetherWith

```kotlin
transitionSpec = {
    (fadeIn() + slideInVertically()) togetherWith (fadeOut() + slideOutVertically())
}
```

---

## بخش ۳ — Shared Element Transitions

`SharedTransitionLayout` به شما اجازه می‌دهد elements را بین screens animate کنید:

```kotlin
@OptIn(ExperimentalSharedTransitionApi::class)
@Composable
fun MyApp() {
    SharedTransitionLayout {
        val navController = rememberNavController()
        NavHost(navController, startDestination = ListScreen) {
            composable<ListScreen> {
                ListScreen(navController, this@SharedTransitionLayout)
            }
            composable<DetailScreen> {
                DetailScreen(navController, this@SharedTransitionLayout)
            }
        }
    }
}
```

### Modifier.sharedBounds

```kotlin
Image(
    painter = painterResource(id = R.drawable.item),
    contentDescription = null,
    modifier = Modifier
        .sharedBounds(
            sharedContentState = rememberSharedContentState(key = "image-$id"),
            animatedVisibilityScope = this@composable
        )
        .size(48.dp)
)
```

---

## بخش ۴ — Custom Transition Specs

```kotlin
transitionSpec = {
    slideInVertically(
        animationSpec = spring(
            dampingRatio = Spring.DampingRatioMediumBouncy,
            stiffness = Spring.StiffnessLow
        )
    ) { it } togetherWith fadeOut()
}
```

---

## بخش ۵ — Common Mistakes

| اشتباه | درست |
|---|---|
| forget `label` در AnimatedContent | همیشه label برای debugging |
| heavy work در transition | transition را simple نگه دارید |
| forget `ExperimentalSharedTransitionApi` | `@OptIn` اضافه کنید |
| shared element بدون key | key باید unique باشد |
| transition در lazy list | فقط برای visible items |

---

## جمع‌بندی

در این جلسه `AnimatedContent`، basic transitions، `SharedTransitionLayout` و custom specs را یاد گرفتید.

**جلسهٔ بعد:** `10-compose-navigation/session-80-multi-screen-project/` — پروژه ناوبری چندصفحه‌ای
