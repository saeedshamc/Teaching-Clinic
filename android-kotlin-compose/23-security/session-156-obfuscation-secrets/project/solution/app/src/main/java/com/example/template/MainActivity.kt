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
fun SecretsScreen() {
    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("Secrets & Obfuscation", style = MaterialTheme.typography.headlineMedium)
        Text("API base: ${ApiConfig.API_BASE_URL}")
        Text("API key: ${ApiConfig.API_KEY.take(8)}...")
        Text("Release build: R8 obfuscation enabled")
    }
}

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent { MaterialTheme { SecretsScreen() } }
    }
}
