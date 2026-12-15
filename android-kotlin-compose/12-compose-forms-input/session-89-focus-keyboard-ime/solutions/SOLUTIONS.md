# راه‌حل تمرین‌های جلسه ۸۹

## آسان

```kotlin
val focusRequester = remember { FocusRequester() }
LaunchedEffect(Unit) { focusRequester.requestFocus() }

OutlinedTextField(
    modifier = Modifier.focusRequester(focusRequester),
    // ...
)
```

```kotlin
val keyboardController = LocalSoftwareKeyboardController.current
keyboardController?.hide()
```

## متوسط

```kotlin
keyboardOptions = KeyboardOptions(imeAction = ImeAction.Next),
keyboardActions = KeyboardActions(onNext = { focusRequester.requestFocus() })
```

```kotlin
keyboardActions = KeyboardActions(
    onDone = {
        focusManager.clearFocus()
        keyboardController?.hide()
    }
)
```

## سخت

```kotlin
if (errors.hasErrors) {
    LaunchedEffect(errors) {
        // focus first error field
    }
}
```
