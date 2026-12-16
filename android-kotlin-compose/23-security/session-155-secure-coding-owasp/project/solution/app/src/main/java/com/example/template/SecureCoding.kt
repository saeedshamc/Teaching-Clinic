package com.example.template

import android.util.Log
import java.security.MessageDigest

// Secure coding examples for Android:
//  - input validation
//  - no secrets in logs
//  - hashing passwords
//  - safe WebView usage
//  - exported component protection

object SecureCoding {

    // 1. Input validation — never trust user input
    fun isValidEmail(email: String): Boolean =
        android.util.Patterns.EMAIL_ADDRESS.matcher(email).matches()

    fun sanitizeInput(input: String): String =
        input.replace(Regex("[<>\"'&]"), "")

    // 2. Never log sensitive data
    fun login(username: String, password: String) {
        // BAD: Log.d("AUTH", "password=$password")
        // GOOD: log only non-sensitive info
        Log.d("AUTH", "login attempt for user=$username")
    }

    // 3. Hash passwords — never store plain text
    fun hashPassword(password: String, salt: String): String {
        val digest = MessageDigest.getInstance("SHA-256")
        val bytes = digest.digest("$salt:$password".toByteArray())
        return bytes.joinToString("") { "%02x".format(it) }
    }

    // 4. WebView hardening
    fun configureWebView(webView: android.webkit.WebView) {
        webView.settings.apply {
            javaScriptEnabled = true // only if needed
            domStorageEnabled = false
            allowFileAccess = false
            allowContentAccess = false
        }
    }

    // 5. Deep link validation
    fun isAllowedDeepLink(uri: android.net.Uri): Boolean {
        val allowedHosts = setOf("example.com", "app.example.com")
        return uri.host in allowedHosts && uri.scheme == "https"
    }
}
