# جلسه ۹۰ — Accessibility در Compose

## اهداف یادگیری

- `contentDescription` را برای screen readers استفاده کنید.
- `heading()`، `role` و `stateDescription` را در `semantics` block بشناسید.
- `liveRegion` را برای dynamic content اضافه کنید.
- Accessibility best practices را در Compose پیاده کنید.

## پیش‌نیازها

- جلسهٔ ۸۹ کامل شده باشد.
- مبانی Compose را بشناسید.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — چرا Accessibility مهم است؟

- Screen readers (TalkBack) برای نابینایان
- Switch Access برای motor disabilities
- Voice Access برای hands-free usage
- Better testing با accessibility checks

---

## بخش ۲ — Content Description

```kotlin
IconButton(
    onClick = { liked = !liked },
    modifier = Modifier.semantics {
        contentDescription = if (liked) "Unlike" else "Like"
    }
) {
    Icon(Icons.Default.Favorite, contentDescription = null)
}
```

> **نکته:** برای `Icon` داخل `IconButton`، `contentDescription = null` بگذارید چون `IconButton` خودش description دارد.

---

## بخش ۳ — Semantics Modifiers

### heading()

```kotlin
Text(
    "Section Title",
    modifier = Modifier.semantics { heading() }
)
```

### role

```kotlin
Surface(
    modifier = Modifier
        .clickable { count++ }
        .semantics {
            contentDescription = "Increment counter"
            role = Role.Button
        }
)
```

### stateDescription

```kotlin
.semantics {
    stateDescription = if (isEnabled) "Enabled" else "Disabled"
}
```

### liveRegion

```kotlin
.semantics {
    liveRegion = LiveRegionMode.Polite  // announce changes
}
```

---

## بخش ۴ — Merge Descendants

```kotlin
Row(
    modifier = Modifier.semantics(mergeDescendants = true) {
        contentDescription = "User profile: Ali, 30 years old"
    }
) {
    Text("Ali")
    Text("30")
}
```

---

## بخش ۵ — Common Mistakes

| اشتباه | درست |
|---|---|
| forget `contentDescription` برای icons | همیشه description برای icons |
| duplicate descriptions | `contentDescription = null` برای inner icons |
| forget `role` برای custom buttons | `role = Role.Button` |
| heavy semantics در lazy lists | فقط برای visible items |
| forget `mergeDescendants` | برای grouped content |

---

## جمع‌بندی

در این جلسه `contentDescription`، `semantics` modifiers، `heading`، `role`، `stateDescription` و `liveRegion` را یاد گرفتید.

**جلسهٔ بعد:** `12-compose-forms-input/session-91-patient-registration-project/` — پروژه فرم ثبت بیمار
