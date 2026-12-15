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

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                BuildInfo()
            }
        }
    }
}

@Composable
fun BuildInfo() {
    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("Build Info", style = MaterialTheme.typography.headlineMedium)
        Text("Build Type: ${BuildConfig.BUILD_TYPE}")
        Text("Debug: ${BuildConfig.DEBUG}")
        Text("Version: ${BuildConfig.VERSION_NAME}")
        Text("Version Code: ${BuildConfig.VERSION_CODE}")
    }
}
