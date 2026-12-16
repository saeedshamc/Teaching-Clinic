# جلسه ۱۴۳ — Compose UI Test

## اهداف یادگیری

- `ui-test-junit4` برای instrumented UI test.
- `createComposeRule` برای set کردن content.
- `onNodeWithText` برای پیدا کردن composable.
- `performTextInput`، `performClick` برای interaction.
- `assertIsDisplayed`، `assertIsEnabled` برای assertion.

## پیش‌نیازها

- جلسهٔ ۱۴۲ کامل شده باشد.
- Emulator یا دستگاه واقعی برای اجرای androidTest.

## زمان پیشنهادی

۴۵ دقیقه.

> **توجه:** این تست‌ها instrumented هستند — روی emulator اجرا می‌شوند، نه JVM.

---

## بخش ۱ — Dependencies

```toml
androidx-compose-ui-test-junit4 = { group = "androidx.compose.ui", name = "ui-test-junit4", version = "1.7.6" }
androidx-compose-ui-test-manifest = { group = "androidx.compose.ui", name = "ui-test-manifest", version = "1.7.6" }
```

```kotlin
androidTestImplementation(libs.androidx.compose.ui.test.junit4)
debugImplementation(libs.androidx.compose.ui.test.manifest)
```

---

## بخش ۲ — ساختار تست

```kotlin
@RunWith(AndroidJUnit4::class)
class LoginFormTest {

    @get:Rule
    val composeTestRule = createComposeRule()

    @Test
    fun buttonDisabledWhenFieldsEmpty() {
        composeTestRule.setContent {
            LoginForm(onLogin = { _, _ -> })
        }
        composeTestRule.onNodeWithText("Sign In").assertIsNotEnabled()
    }
}
```

`setContent` composable را در test render می‌کند — بدون نیاز به Activity.

---

## بخش ۳ — پیدا کردن Node

```kotlin
composeTestRule.onNodeWithText("Email")           // متن
composeTestRule.onNodeWithContentDescription("X") // accessibility
composeTestRule.onNodeWithTag("submit")           // Modifier.testTag
composeTestRule.onNode(hasText("Sign") and hasClickAction())
```

---

## بخش ۴ — Interaction

```kotlin
composeTestRule.onNodeWithText("Email").performTextInput("a@b.com")
composeTestRule.onNodeWithText("Sign In").performClick()
composeTestRule.onNodeWithText("Sign In").assertIsDisplayed()
composeTestRule.onNodeWithText("Sign In").assertIsNotEnabled()
```

---

## بخش ۵ — testTag

برای متن‌های تکراری یا dynamic:

```kotlin
Button(modifier = Modifier.testTag("submit_button")) { Text("Sign In") }
```

```kotlin
composeTestRule.onNodeWithTag("submit_button").performClick()
```

---

## بخش ۶ — Common Mistakes

| اشتباه | درست |
|---|---|
| تست در `test/` به‌جای `androidTest/` | UI test در `androidTest` |
| `setContent` بدون rule | `createComposeRule` لازم است |
| متن فارسی/انگلیسی تکراری | `testTag` استفاده کنید |
| `performClick` روی disabled | ابتدا `assertIsEnabled` |
| انتظار بدون `waitForIdle` | Compose خودکار wait می‌کند |

---

## جمع‌بندی

در این جلسه Compose UI Test را یاد گرفتید — instrumented test برای UI.

**جلسهٔ بعد:** `21-testing-and-quality/session-144-espresso-legacy/` — Espresso (Legacy)
