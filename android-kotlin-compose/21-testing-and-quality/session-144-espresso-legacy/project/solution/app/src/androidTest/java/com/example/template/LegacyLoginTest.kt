package com.example.template

import androidx.test.espresso.Espresso.onView
import androidx.test.espresso.action.ViewActions.click
import androidx.test.espresso.action.ViewActions.typeText
import androidx.test.espresso.assertion.ViewAssertions.matches
import androidx.test.espresso.matcher.ViewMatchers.isDisplayed
import androidx.test.espresso.matcher.ViewMatchers.withId
import androidx.test.espresso.matcher.ViewMatchers.withText
import androidx.test.ext.junit.rules.ActivityScenarioRule
import androidx.test.ext.junit.runners.AndroidJUnit4
import org.junit.Rule
import org.junit.Test
import org.junit.runner.RunWith

@RunWith(AndroidJUnit4::class)
class LegacyLoginTest {

    @get:Rule
    val activityRule = ActivityScenarioRule(LegacyLoginActivity::class.java)

    @Test
    fun loginButtonUpdatesStatus() {
        onView(withId(R.id.legacy_email_input)).perform(typeText("user@test.com"))
        onView(withId(R.id.legacy_password_input)).perform(typeText("pass123"))
        onView(withId(R.id.legacy_login_button)).perform(click())
        onView(withId(R.id.legacy_status_text))
            .check(matches(withText("Signing in as user@test.com")))
        onView(withId(R.id.legacy_login_button)).check(matches(isDisplayed()))
    }
}
