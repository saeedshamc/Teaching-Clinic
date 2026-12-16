# راه‌حل تمرین‌های جلسه ۱۴۴

## آسان

```xml
<resources>
    <item name="legacy_email_input" type="id" />
    <item name="legacy_password_input" type="id" />
</resources>
```

## متوسط

```kotlin
@get:Rule
val activityRule = ActivityScenarioRule(LegacyLoginActivity::class.java)

onView(withId(R.id.legacy_login_button)).perform(click())
```

## سخت

```kotlin
onView(withId(R.id.legacy_email_input)).perform(typeText("user@test.com"))
onView(withId(R.id.legacy_status_text))
    .check(matches(withText("Signing in as user@test.com")))
```
