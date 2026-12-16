# جلسه ۱۴۴ — Espresso (Legacy)

## اهداف یادیری

- چرا Espresso برای Views است، نه Compose.
- `ActivityScenarioRule` برای راه‌اندازی Activity.
- `onView` + `withId`/`withText` برای پیدا کردن View.
- `perform` برای interaction، `check` برای assertion.
- Migration به Compose UI Test.

## پیش‌نیازها

- جلسهٔ ۱۴۳ کامل شده باشد.
- آشنایی با Views (XML یا programmatic).

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — چرا Legacy؟

بیشتر اپ‌های production هنوز Views دارند. Espresso برای تست آن‌هاست — Compose UI Test جایگزین آن برای اپ‌های جدید است.

---

## بخش ۲ — Dependencies

```toml
androidx-espresso-core = { group = "androidx.test.espresso", name = "espresso-core", version.ref = "espresso" }
androidx-junit = { group = "androidx.test.ext", name = "junit", version.ref = "junit-ext" }
androidx-test-core = { group = "androidx.test", name = "core", version.ref = "androidx-test-core" }
```

```kotlin
androidTestImplementation(libs.androidx.espresso.core)
androidTestImplementation(libs.androidx.junit)
androidTestImplementation(libs.androidx.test.core)
```

---

## بخش ۳ — ActivityScenarioRule

```kotlin
@RunWith(AndroidJUnit4::class)
class LegacyLoginTest {

    @get:Rule
    val activityRule = ActivityScenarioRule(LegacyLoginActivity::class.java)

    @Test
    fun loginButtonUpdatesStatus() {
        onView(withId(R.id.legacy_login_button)).perform(click())
    }
}
```

`ActivityScenarioRule` Activity را قبل از هر تست اجرا و بعد پاک می‌کند.

---

## بخش ۴ — Find و Interact

```kotlin
// Find
onView(withId(R.id.legacy_email_input))
onView(withText("Sign In"))
onView(allOf(withId(R.id.x), isDisplayed()))

// Interact
.perform(typeText("user@test.com"))
.perform(click())
.perform(replaceText("new"))
.perform(clearText())

// Assert
.check(matches(isDisplayed()))
.check(matches(withText("Signing in as ...")))
.check(matches(not(isEnabled())))
```

---

## بخش ۵ — Ids

برای Views باید `android:id` در XML یا `res/values/ids.xml` باشد:

```xml
<item name="legacy_email_input" type="id" />
```

یا `View.generateViewId()` برای programmatic views.

---

## بخش ۶ — Migration

| Espresso | Compose UI Test |
|---|---|
| `onView(withId)` | `onNodeWithTag` |
| `onView(withText)` | `onNodeWithText` |
| `ActivityScenarioRule` | `createComposeRule` + `setContent` |
| `performClick` | `performClick` |
| `check(matches)` | `assertIsDisplayed` |

---

## بخش ۷ — Common Mistakes

| اشتباه | درست |
|---|---|
| `onView` برای Compose | `onNode` برای Compose |
| بدون `id` در Views | `ids.xml` یا `android:id` |
| `Thread.sleep` برای wait | `IdlingResource` یا `waitForIdle` |
| تست در `test/` | UI test در `androidTest/` |
| Activity بدون manifest | در Manifest declare کنید |

---

## جمع‌بندی

در این جلسه Espresso برای Views و migration به Compose UI Test را یاد گرفتید.

**جلسهٔ بعد:** `21-testing-and-quality/session-145-screenshot-tests/` — Screenshot Test
