package com.example.template

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp

@Composable
fun SecureCodingScreen() {
    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("Secure Coding", style = MaterialTheme.typography.headlineMedium)
        Text("isValidEmail: ${SecureCoding.isValidEmail("a@b.com")}")
        Text("sanitize: ${SecureCoding.sanitizeInput("<script>")}")
        Text("hash: ${SecureCoding.hashPassword("pass", "salt").take(16)}...")
    }
}

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent { MaterialTheme { SecureCodingScreen() } }
    }
}
