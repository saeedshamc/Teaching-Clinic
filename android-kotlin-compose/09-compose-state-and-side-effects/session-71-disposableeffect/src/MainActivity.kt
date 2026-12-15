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
import androidx.compose.runtime.DisposableEffect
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
                DisposableEffectDemo()
            }
        }
    }
}

@Composable
fun DisposableEffectDemo() {
    var counter by remember { mutableStateOf(0) }
    var status by remember { mutableStateOf("Disconnected") }

    // DisposableEffect — resource setup و cleanup
    DisposableEffect(Unit) {
        status = "Connected"
        // cleanup when leaving composition
        onDispose {
            status = "Disconnected"
        }
    }

    // DisposableEffect با key — restart با key change
    DisposableEffect(counter) {
        // setup when counter changes
        onDispose {
            // cleanup before restart
        }
    }

    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("DisposableEffect Demo", style = MaterialTheme.typography.headlineMedium)
        Text("Status: $status")
        Text("Counter: $counter")
    }
}
