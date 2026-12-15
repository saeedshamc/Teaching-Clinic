# راه‌حل تمرین‌های جلسه ۳۲

## آسان

```kotlin
val state = MutableStateFlow(0)
state.value = 1
state.collect { println(it) }

val events = MutableSharedFlow<String>()
events.emit("event")
events.collect { println(it) }
```

## متوسط

### ۴. stateIn
```kotlin
val uiState = repository.dataFlow
    .map { UiState(data = it) }
    .stateIn(scope, SharingStarted.WhileSubscribed(), UiState())
```

### ۵. shareIn
```kotlin
val events = repository.eventFlow
    .shareIn(scope, SharingStarted.WhileSubscribed())
```

## سخت

### ۶. encapsulation
```kotlin
private val _state = MutableStateFlow(UiState())
val state: StateFlow<UiState> = _state.asStateFlow()
```

### ۷. replay
```kotlin
val events = MutableSharedFlow<String>(replay = 1)
// آخرین event برای collector جدید هم می‌آید
```
