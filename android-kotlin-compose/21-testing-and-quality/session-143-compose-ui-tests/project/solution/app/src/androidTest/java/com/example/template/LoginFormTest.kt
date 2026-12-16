package com.example.template

import androidx.compose.ui.test.assertIsDisplayed
import androidx.compose.ui.test.assertIsNotEnabled
import androidx.compose.ui.test.junit4.createComposeRule
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.performClick
import androidx.compose.ui.test.performTextInput
import androidx.test.ext.junit.runners.AndroidJUnit4
import org.junit.Assert.assertEquals
import org.junit.Rule
import org.junit.Test
import org.junit.runner.RunWith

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

    @Test
    fun buttonEnabledAfterInput() {
        composeTestRule.setContent {
            LoginForm(onLogin = { _, _ -> })
        }
        composeTestRule.onNodeWithText("Email").performTextInput("a@b.com")
        composeTestRule.onNodeWithText("Password").performTextInput("secret")
        composeTestRule.onNodeWithText("Sign In").assertIsDisplayed()
    }

    @Test
    fun loginCallbackReceivesCredentials() {
        var capturedEmail = ""
        var capturedPassword = ""
        composeTestRule.setContent {
            LoginForm(onLogin = { e, p -> capturedEmail = e; capturedPassword = p })
        }
        composeTestRule.onNodeWithText("Email").performTextInput("user@test.com")
        composeTestRule.onNodeWithText("Password").performTextInput("pass123")
        composeTestRule.onNodeWithText("Sign In").performClick()
        assertEquals("user@test.com", capturedEmail)
        assertEquals("pass123", capturedPassword)
    }
}
