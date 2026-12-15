# راه‌حل تمرین‌های جلسه ۵۸

## آسان

```kotlin
Scaffold(
    topBar = { TopAppBar(title = { Text("App") }) }
) { padding -> Content(Modifier.padding(padding)) }
```

```kotlin
FloatingActionButton(onClick = {}) { Icon(Icons.Filled.Add, "Add") }
```

## متوسط

```kotlin
NavigationBar {
    NavigationBarItem(selected = tab == 0, onClick = { tab = 0 }, icon = { Icon(...) }, label = { Text("Home") })
}
```

## سخت

```kotlin
val scrollBehavior = TopAppBarDefaults.enterAlwaysScrollBehavior()
TopAppBar(title = { Text("App") }, scrollBehavior = scrollBehavior)
Scaffold(modifier = Modifier.nestedScroll(scrollBehavior.nestedScrollConnection)) { }
```

```kotlin
ModalNavigationDrawer(drawerContent = { /* drawer */ }) { /* content */ }
```
