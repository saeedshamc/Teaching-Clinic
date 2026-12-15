# جلسه ۸۷ — TextField و Input

## اهداف یادگیری

- `OutlinedTextField` و `TextField` را بشناسید.
- `KeyboardOptions` برای keyboard types استفاده کنید.
- `PasswordVisualTransformation` برای password fields.
- Input filtering و validation را درک کنید.

## پیش‌نیازها

- جلسهٔ ۸۶ کامل شده باشد.
- مبانی Compose را بشناسید.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — TextField Types

### OutlinedTextField

```kotlin
OutlinedTextField(
    value = text,
    onValueChange = { text = it },
    label = { Text("Name") },
    modifier = Modifier.fillMaxWidth()
)
```

### TextField

```kotlin
TextField(
    value = text,
    onValueChange = { text = it },
    label = { Text("Name") },
    modifier = Modifier.fillMaxWidth()
)
```

| Feature | OutlinedTextField | TextField |
|---|---|---|
| Style | Outlined border | Filled background |
| Use case | Forms | Search, simple inputs |

---

## بخش ۲ — Keyboard Options

```kotlin
OutlinedTextField(
    value = email,
    onValueChange = { email = it },
    keyboardOptions = KeyboardOptions(
        keyboardType = KeyboardType.Email,
        imeAction = ImeAction.Next
    )
)
```

### Keyboard Types

| Type | Use case |
|---|---|
| `KeyboardType.Text` | General text |
| `KeyboardType.Email` | Email addresses |
| `KeyboardType.Password` | Passwords |
| `KeyboardType.Number` | Numbers |
| `KeyboardType.Phone` | Phone numbers |
| `KeyboardType.Uri` | URLs |

### IME Actions

| Action | Behavior |
|---|---|
| `ImeAction.Next` | Move to next field |
| `ImeAction.Done` | Close keyboard |
| `ImeAction.Search` | Trigger search |
| `ImeAction.Send` | Send message |

---

## بخش ۳ — Password Fields

```kotlin
OutlinedTextField(
    value = password,
    onValueChange = { password = it },
    visualTransformation = PasswordVisualTransformation(),
    keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Password)
)
```

### Toggle Visibility

```kotlin
var passwordVisible by remember { mutableStateOf(false) }

OutlinedTextField(
    value = password,
    onValueChange = { password = it },
    visualTransformation = if (passwordVisible) VisualTransformation.None else PasswordVisualTransformation(),
    trailingIcon = {
        IconButton(onClick = { passwordVisible = !passwordVisible }) {
            Icon(if (passwordVisible) Icons.Default.Visibility else Icons.Default.VisibilityOff, null)
        }
    }
)
```

---

## بخش ۴ — Input Filtering

```kotlin
OutlinedTextField(
    value = age,
    onValueChange = { age = it.filter { c -> c.isDigit() } },
    keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number)
)
```

### Phone Number Format

```kotlin
onValueChange = { input ->
    phone = input.filter { it.isDigit() }.take(11)
}
```

---

## بخش ۵ — Common Mistakes

| اشتباه | درست |
|---|---|
| forget `onValueChange` | همیشه `onValueChange` برای state update |
| forget `label` | label برای accessibility |
| heavy validation در `onValueChange` | validation در separate function |
| forget `keyboardOptions` | keyboard type برای UX |
| password بدون `visualTransformation` | `PasswordVisualTransformation` برای security |

---

## جمع‌بندی

در این جلسه `OutlinedTextField`، `TextField`، `KeyboardOptions`، password fields و input filtering را یاد گرفتید.

**جلسهٔ بعد:** `12-compose-forms-input/session-88-forms-and-validation/` — فرم و Validation
