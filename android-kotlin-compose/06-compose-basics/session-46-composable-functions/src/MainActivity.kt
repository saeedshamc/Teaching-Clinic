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
                ComposableDemo()
            }
        }
    }
}

@Composable
fun ComposableDemo() {
    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Greeting("Android")
        Counter(value = 42)
        ProfileCard(name = "Ali", role = "Developer")
    }
}

@Composable
fun Greeting(name: String) {
    Text("Hello, $name!", style = MaterialTheme.typography.headlineMedium)
}

@Composable
fun Counter(value: Int) {
    Text("Count: $value", style = MaterialTheme.typography.bodyLarge)
}

@Composable
fun ProfileCard(name: String, role: String) {
    Column(modifier = Modifier.padding(top = 8.dp)) {
        Text(name, style = MaterialTheme.typography.titleMedium)
        Text(role, style = MaterialTheme.typography.bodySmall)
    }
}
