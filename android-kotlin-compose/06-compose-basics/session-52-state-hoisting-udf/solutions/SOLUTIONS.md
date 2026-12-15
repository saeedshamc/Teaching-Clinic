# راه‌حل تمرین‌های جلسه ۵۲

## آسان

```kotlin
// قبل — state داخل composable
@Composable
fun Counter() {
    var count by remember { mutableStateOf(0) }
    Text("$count")
}

// بعد — state hoisted
@Composable
fun CounterScreen() {
    var count by remember { mutableStateOf(0) }
    Counter(count = count, onIncrement = { count++ })
}

@Composable
fun Counter(count: Int, onIncrement: () -> Unit) {
    Text("$count")
    Button(onClick = onIncrement) { Text("+") }
}
```

## متوسط

```kotlin
@Composable
fun Form(name: String, onNameChange: (String) -> Unit) {
    TextField(value = name, onValueChange = onNameChange)
}
```

## سخت

- UDF: state flows down, events flow up
- ViewModel: `viewModel.uiState.collectAsState()`
