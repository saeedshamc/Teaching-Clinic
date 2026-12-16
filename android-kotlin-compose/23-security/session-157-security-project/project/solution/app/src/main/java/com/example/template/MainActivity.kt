package com.example.template

import android.content.Context
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import androidx.security.crypto.EncryptedSharedPreferences
import androidx.security.crypto.MasterKey

// Security project: combines EncryptedSharedPreferences, input validation,
// and secure token handling in one screen.
object SecureStore {
    private const val FILE = "secure_store"
    private const val KEY_TOKEN = "token"
    private const val KEY_EMAIL = "email"

    private fun prefs(context: Context): android.content.SharedPreferences {
        val masterKey = MasterKey.Builder(context)
            .setKeyScheme(MasterKey.KeyScheme.AES256_GCM)
            .build()
        return EncryptedSharedPreferences.create(
            context, FILE, masterKey,
            EncryptedSharedPreferences.PrefKeyEncryptionScheme.AES256_SIV,
            EncryptedSharedPreferences.PrefValueEncryptionScheme.AES256_GCM
        )
    }

    fun save(context: Context, email: String, token: String) {
        prefs(context).edit()
            .putString(KEY_EMAIL, email)
            .putString(KEY_TOKEN, token)
            .apply()
    }

    fun email(context: Context): String? = prefs(context).getString(KEY_EMAIL, null)
    fun token(context: Context): String? = prefs(context).getString(KEY_TOKEN, null)
    fun clear(context: Context) = prefs(context).edit().clear().apply()
}

fun isValidEmail(email: String): Boolean =
    android.util.Patterns.EMAIL_ADDRESS.matcher(email).matches()

@Composable
fun SecurityProjectScreen() {
    val context = LocalContext.current
    var email by remember { mutableStateOf("") }
    var token by remember { mutableStateOf("") }
    var status by remember { mutableStateOf("Ready") }
    var savedEmail by remember { mutableStateOf(SecureStore.email(context) ?: "") }

    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("Security Project", style = MaterialTheme.typography.headlineMedium)
        Text("Saved email: ${savedEmail.ifEmpty { "none" }}")
        Text("Status: $status")

        OutlinedTextField(
            value = email,
            onValueChange = { email = it },
            label = { Text("Email") },
            isError = email.isNotBlank() && !isValidEmail(email),
            modifier = Modifier.fillMaxWidth().padding(vertical = 4.dp)
        )
        OutlinedTextField(
            value = token,
            onValueChange = { token = it },
            label = { Text("Token") },
            modifier = Modifier.fillMaxWidth().padding(vertical = 4.dp)
        )

        Button(
            onClick = {
                if (!isValidEmail(email)) {
                    status = "Invalid email"
                } else {
                    SecureStore.save(context, email, token)
                    savedEmail = SecureStore.email(context) ?: ""
                    status = "Saved securely"
                }
            },
            enabled = isValidEmail(email) && token.isNotBlank(),
            modifier = Modifier.fillMaxWidth().padding(vertical = 4.dp)
        ) { Text("Save Credentials") }

        Button(
            onClick = {
                SecureStore.clear(context)
                savedEmail = ""
                status = "Cleared"
            },
            modifier = Modifier.fillMaxWidth().padding(vertical = 4.dp)
        ) { Text("Clear") }
    }
}

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent { MaterialTheme { SecurityProjectScreen() } }
    }
}
