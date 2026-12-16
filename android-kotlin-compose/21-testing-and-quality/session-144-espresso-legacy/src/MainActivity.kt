package com.example.template

import android.os.Bundle
import android.widget.Button
import android.widget.EditText
import android.widget.LinearLayout
import android.widget.TextView
import androidx.activity.ComponentActivity

// Legacy Views-based login activity for Espresso testing.
// XML/Views apps still exist in production — this is how you test them.
class LegacyLoginActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        val layout = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(48, 48, 48, 48)
        }

        val emailInput = EditText(this).apply {
            hint = "Email"
            id = R.id.legacy_email_input
        }
        val passwordInput = EditText(this).apply {
            hint = "Password"
            inputType = android.text.InputType.TYPE_CLASS_TEXT or
                android.text.InputType.TYPE_TEXT_VARIATION_PASSWORD
            id = R.id.legacy_password_input
        }
        val statusText = TextView(this).apply {
            id = R.id.legacy_status_text
            text = "Ready"
        }
        val loginButton = Button(this).apply {
            id = R.id.legacy_login_button
            text = "Sign In"
            setOnClickListener {
                statusText.text = "Signing in as ${emailInput.text}"
            }
        }

        layout.addView(emailInput)
        layout.addView(passwordInput)
        layout.addView(loginButton)
        layout.addView(statusText)
        setContentView(layout)
    }
}
