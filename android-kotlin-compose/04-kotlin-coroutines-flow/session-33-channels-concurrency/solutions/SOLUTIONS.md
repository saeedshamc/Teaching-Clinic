# راه‌حل تمرین‌های جلسه ۳۳

## آسان

```kotlin
val channel = Channel<Int>()
launch { channel.send(1); channel.send(2); channel.close() }
for (v in channel) println(v)
```

## متوسط

### ۴. capacity
```kotlin
val ch = Channel<Int>(capacity = 3)
```

### ۵. fan-out
```kotlin
val ch = produce { repeat(6) { send(it) } }
val consumers = (1..2).map { launch { for (v in ch) println("C$it: $v") } }
```

## سخت

### ۶. actor
```kotlin
val actor = actor<Msg> {
    var count = 0
    for (msg in channel) { when(msg) { is Inc -> count++; is Get -> msg.cb(count) } }
}
```

### ۷. fan-in
```kotlin
val ch = Channel<Int>()
launch { repeat(3) { ch.send(it) } }
launch { repeat(3) { ch.send(it + 10) } }
// merge با receiveAsFlow یا manual
```
