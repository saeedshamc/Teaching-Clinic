package com.example.template

import android.content.Intent
import android.net.Uri
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                IntentDemo()
            }
        }
    }
}

@Composable
fun IntentDemo() {
    Scaffold { padding ->
        Column(modifier = Modifier.padding(padding).padding(16.dp)) {
            Text("Intent Demo", style = MaterialTheme.typography.headlineMedium)

            Button(onClick = {
                val intent = Intent(Intent.ACTION_VIEW, Uri.parse("https://example.com"))
                // startActivity(intent) — در اپ واقعی
            }) {
                Text("Open Website (Implicit)")
            }

            Button(onClick = {
                val intent = Intent(Intent.ACTION_SEND)
                intent.type = "text/plain"
                intent.putExtra(Intent.EXTRA_TEXT, "Hello from app!")
                // startActivity(Intent.createChooser(intent, "Share"))
            }) {
                Text("Share Text")
            }
        }
    }
}
