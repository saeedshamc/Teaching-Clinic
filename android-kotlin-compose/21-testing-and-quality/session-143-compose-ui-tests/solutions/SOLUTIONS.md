# راه‌حل تمرین‌های جلسه ۱۴۳

## آسان

```kotlin
androidTestImplementation(libs.androidx.compose.ui.test.junit4)
debugImplementation(libs.androidx.compose.ui.test.manifest)
```

```kotlin
@get:Rule
val composeTestRule = createComposeRule()
```

## متوسط

```kotlin
composeTestRule.onNodeWithText("Email").performTextInput("a@b.com")
composeTestRule.onNodeWithText("Sign In").assertIsDisplayed()
```

## سخت

```kotlin
composeTestRule.onNodeWithText("Sign In").performClick()
assertEquals("user@test.com", capturedEmail)

composeTestRule.onNodeWithContentDescription("Profile")
    .assertIsDisplayed()
```
