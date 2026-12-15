# راه‌حل تمرین‌های جلسه ۸۷

## آسان

```kotlin
OutlinedTextField(
    value = text,
    onValueChange = { text = it },
    label = { Text("Label") }
)
```

```kotlin
keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Email)
```

```kotlin
visualTransformation = PasswordVisualTransformation()
```

## متوسط

```kotlin
onValueChange = { text = it.filter { c -> c.isDigit() } }
```

```kotlin
leadingIcon = { Icon(Icons.Default.Person, null) }
```

## سخت

```kotlin
val isError = text.isNotEmpty() && !text.contains("@")
OutlinedTextField(
    value = text,
    onValueChange = { text = it },
    isError = isError,
    supportingText = { if (isError) Text("Invalid email") }
)
```
