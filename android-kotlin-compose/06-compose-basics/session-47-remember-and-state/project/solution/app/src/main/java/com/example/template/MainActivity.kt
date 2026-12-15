package com.example.template

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                StateDemo()
            }
        }
    }
}

@Composable
fun StateDemo() {
    var count by remember { mutableStateOf(0) }
    var name by remember { mutableStateOf("کاربر") }
    val doubled = remember { mutableStateOf(count * 2) }

    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("State Demo", style = MaterialTheme.typography.headlineMedium)
        Text("Count: $count")
        Text("Doubled: ${count * 2}")
        Text("Name: $name")

        Button(onClick = { count++ }, modifier = Modifier.padding(top = 8.dp)) {
            Text("Increment")
        }
        Button(onClick = { name = if (name == "کاربر") "مهمان" else "کاربر" }) {
            Text("Change Name")
        }
    }
}
