# جلسه ۸۹ — Focus، Keyboard و IME

## اهداف یادگیری

- `FocusRequester` را برای programmatic focus استفاده کنید.
- `LocalFocusManager` و `LocalSoftwareKeyboardController` را بشناسید.
- `ImeAction` و `KeyboardActions` را برای keyboard navigation استفاده کنید.
- Auto-focus و focus management را پیاده کنید.

## پیش‌نیازها

- جلسهٔ ۸۸ کامل شده باشد.
- TextFieldها را بشناسید.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — FocusRequester

`FocusRequester` برای programmatic focus:

```kotlin
val focusRequester = remember { FocusRequester() }

// Auto-focus on launch
LaunchedEffect(Unit) {
    focusRequester.requestFocus()
}

OutlinedTextField(
    value = name,
    onValueChange = { name = it },
    modifier = Modifier.focusRequester(focusRequester)
)
```

---

## بخش ۲ — Keyboard Controller

```kotlin
val keyboardController = LocalSoftwareKeyboardController.current
val focusManager = LocalFocusManager.current

// Hide keyboard
keyboardController?.hide()

// Clear focus
focusManager.clearFocus()
```

---

## بخش ۳ — IME Actions

```kotlin
OutlinedTextField(
    value = email,
    onValueChange = { email = it },
    keyboardOptions = KeyboardOptions(
        keyboardType = KeyboardType.Email,
        imeAction = ImeAction.Next
    ),
    keyboardActions = KeyboardActions(
        onNext = { /* move to next field */ },
        onDone = { /* submit or close */ },
        onSearch = { /* trigger search */ }
    )
)
```

### IME Actions

| Action | Use case |
|---|---|
| `ImeAction.Next` | Move to next field |
| `ImeAction.Done` | Close keyboard/submit |
| `ImeAction.Search` | Trigger search |
| `ImeAction.Send` | Send message |
| `ImeAction.Go` | Navigate |

---

## بخش ۴ — Focus Navigation

```kotlin
val nameFocus = remember { FocusRequester() }
val emailFocus = remember { FocusRequester() }
val messageFocus = remember { FocusRequester() }

OutlinedTextField(
    value = name,
    onValueChange = { name = it },
    modifier = Modifier.focusRequester(nameFocus),
    keyboardOptions = KeyboardOptions(imeAction = ImeAction.Next),
    keyboardActions = KeyboardActions(onNext = { emailFocus.requestFocus() })
)

OutlinedTextField(
    value = email,
    onValueChange = { email = it },
    modifier = Modifier.focusRequester(emailFocus),
    keyboardOptions = KeyboardOptions(imeAction = ImeAction.Next),
    keyboardActions = KeyboardActions(onNext = { messageFocus.requestFocus() })
)

OutlinedTextField(
    value = message,
    onValueChange = { message = it },
    modifier = Modifier.focusRequester(messageFocus),
    keyboardOptions = KeyboardOptions(imeAction = ImeAction.Done),
    keyboardActions = KeyboardActions(
        onDone = {
            focusManager.clearFocus()
            keyboardController?.hide()
        }
    )
)
```

---

## بخش ۵ — Common Mistakes

| اشتباه | درست |
|---|---|
| forget `focusRequester` modifier | `Modifier.focusRequester()` برای هر field |
| heavy work در `onNext`/`onDone` | actions را simple نگه دارید |
| forget `clearFocus` | `focusManager.clearFocus()` برای cleanup |
| forget `keyboardController?.hide()` | hide keyboard برای UX |
| focus بدون `LaunchedEffect` | `LaunchedEffect` برای initial focus |

---

## جمع‌بندی

در این جلسه `FocusRequester`، `LocalFocusManager`، `LocalSoftwareKeyboardController`، `ImeAction` و `KeyboardActions` را یاد گرفتید.

**جلسهٔ بعد:** `12-compose-forms-input/session-90-accessibility-compose/` — Accessibility در Compose
