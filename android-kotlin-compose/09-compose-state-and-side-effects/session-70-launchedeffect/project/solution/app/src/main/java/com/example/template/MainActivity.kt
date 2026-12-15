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
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import kotlinx.coroutines.delay

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                LaunchedEffectDemo()
            }
        }
    }
}

@Composable
fun LaunchedEffectDemo() {
    var count by remember { mutableIntStateOf(0) }
    var timer by remember { mutableIntStateOf(0) }
    var logs by remember { mutableStateOf(listOf<String>()) }

    // LaunchedEffect با key — وقتی key تغییر کند restart می‌شود
    LaunchedEffect(count) {
        logs = logs + "Effect started for count=$count"
        delay(1000)
        logs = logs + "Effect completed for count=$count"
    }

    // LaunchedEffect بدون key — فقط یک بار
    LaunchedEffect(Unit) {
        logs = logs + "App started"
    }

    // Timer با LaunchedEffect
    LaunchedEffect(Unit) {
        while (true) {
            delay(1000)
            timer++
        }
    }

    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("LaunchedEffect Demo", style = MaterialTheme.typography.headlineMedium)
        Text("Count: $count")
        Text("Timer: $timer")
        Text("Logs:")
        logs.takeLast(5).forEach { Text("  $it", style = MaterialTheme.typography.bodySmall) }

        Button(onClick = { count++ }, modifier = Modifier.padding(top = 16.dp)) {
            Text("Increment (restart effect)")
        }
    }
}
