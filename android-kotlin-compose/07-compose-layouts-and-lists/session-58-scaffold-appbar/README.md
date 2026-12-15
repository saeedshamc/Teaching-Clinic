# جلسه ۵۸ — Scaffold و AppBar

## اهداف یادگیری

- `Scaffold` را بشناسید — layout استاندارد Material.
- `TopAppBar`، `NavigationBar` و `FloatingActionButton` را استفاده کنید.
- `contentPadding` از Scaffold را مدیریت کنید.
- `ModalNavigationDrawer` و `NavigationRail` را بشناسید.
- `scrollBehavior` برای collapsing toolbar را یاد بگیرید.

## پیش‌نیازها

- جلسهٔ ۵۷ کامل شده باشد.

## زمان پیشنهادی

۵۰ دقیقه.

---

## بخش ۱ — Scaffold

`Scaffold` یک layout استاندارد Material است که این slotها را دارد:

```kotlin
Scaffold(
    topBar = { TopAppBar(...) },
    bottomBar = { NavigationBar(...) },
    floatingActionButton = { FloatingActionButton(...) },
    drawerContent = { ModalDrawerSheet(...) },
    snackbarHost = { SnackbarHost(...) }
) { padding ->
    // content — padding را بگیرید
    Content(Modifier.padding(padding))
}
```

### padding از Scaffold

Scaffold به content یک `PaddingValues` می‌دهد که space بالای topBar، bottomBar و FAB را نشان می‌دهد — همیشه به content بدهید:

```kotlin
Scaffold(...) { padding ->
    LazyColumn(modifier = Modifier.padding(padding)) { }
}
```

فراموش کردن padding → content زیر topBar یا بالای bottomBar می‌رود.

---

## بخش ۲ — TopAppBar

```kotlin
TopAppBar(
    title = { Text("My App") },
    navigationIcon = {
        IconButton(onClick = { }) {
            Icon(Icons.Filled.ArrowBack, "Back")
        }
    },
    actions = {
        IconButton(onClick = { }) { Icon(Icons.Filled.Search, "Search") }
        IconButton(onClick = { }) { Icon(Icons.Filled.MoreVert, "More") }
    }
)
```

### Medium و Large AppBar

```kotlin
MediumTopAppBar(title = { Text("App") })
LargeTopAppBar(title = { Text("App") })
```

---

## بخش ۳ — scrollBehavior (Collapsing)

```kotlin
val scrollBehavior = TopAppBarDefaults.enterAlwaysScrollBehavior()

Scaffold(
    topBar = {
        TopAppBar(
            title = { Text("App") },
            scrollBehavior = scrollBehavior
        )
    },
    modifier = Modifier.nestedScroll(scrollBehavior.nestedScrollConnection)
) { padding ->
    LazyColumn(modifier = Modifier.padding(padding).nestedScroll(scrollBehavior.nestedScrollConnection)) { }
}
```

وقتی scroll می‌کنید، topBar collapse می‌شود.

---

## بخش ۴ — NavigationBar

```kotlin
NavigationBar {
    NavigationBarItem(
        selected = selectedTab == 0,
        onClick = { selectedTab = 0 },
        icon = { Icon(Icons.Filled.Home, "Home") },
        label = { Text("Home") }
    )
    NavigationBarItem(
        selected = selectedTab == 1,
        onClick = { selectedTab = 1 },
        icon = { Icon(Icons.Filled.Favorite, "Favorites") },
        label = { Text("Favorites") }
    )
}
```

### NavigationRail (برای tablet)

```kotlin
NavigationRail {
    NavigationRailItem(
        selected = selectedTab == 0,
        onClick = { selectedTab = 0 },
        icon = { Icon(Icons.Filled.Home, "Home") },
        label = { Text("Home") }
    )
}
```

---

## بخش ۵ — FloatingActionButton

```kotlin
Scaffold(
    floatingActionButton = {
        FloatingActionButton(onClick = { }) {
            Icon(Icons.Filled.Add, "Add")
        }
    }
) { padding -> }
```

### FAB با extended

```kotlin
ExtendedFloatingActionButton(
    onClick = { },
    icon = { Icon(Icons.Filled.Add, "Add") },
    text = { Text("New Note") }
)
```

### FAB placement

```kotlin
floatingActionButtonPosition = FabPosition.End
floatingActionButtonPosition = FabPosition.Center
floatingActionButtonPosition = FabPosition.EndOverlay
```

---

## بخش ۶ — ModalNavigationDrawer

```kotlin
val drawerState = rememberDrawerState(initialValue = DrawerValue.Closed)
val scope = rememberCoroutineScope()

ModalNavigationDrawer(
    drawerState = drawerState,
    drawerContent = {
        ModalDrawerSheet {
            Text("Drawer content")
        }
    }
) {
    Scaffold(
        topBar = {
            TopAppBar(
                title = { Text("App") },
                navigationIcon = {
                    IconButton(onClick = { scope.launch { drawerState.open() } }) {
                        Icon(Icons.Filled.Menu, "Menu")
                    }
                }
            )
        }
    ) { padding -> }
}
```

---

## بخش ۷ — Common Mistakes

| اشتباه | درست |
|---|---|
| فراموش کردن `padding` از Scaffold | همیشه `Modifier.padding(padding)` |
| TopAppBar بدون `OptIn` | `@OptIn(ExperimentalMaterial3Api::class)` |
| NavigationBar بدون selected state | `selected = currentTab == index` |
| FAB بدون onClick | همیشه `onClick` لازم است |
| drawer بدون coroutine scope | `rememberCoroutineScope` برای open/close |

---

## جمع‌بندی

در این جلسه Scaffold، TopAppBar، NavigationBar، FAB، drawer و scrollBehavior را یاد گرفتید.

**جلسهٔ بعد:** `07-compose-layouts-and-lists/session-59-custom-layouts/` — Custom Layout
