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
                TimerApp()
            }
        }
    }
}

@Composable
fun TimerApp() {
    var seconds by remember { mutableIntStateOf(0) }
    var isRunning by remember { mutableStateOf(false) }
    var laps by remember { mutableStateOf(listOf<Int>()) }

    LaunchedEffect(isRunning) {
        while (isRunning) {
            delay(1000)
            seconds++
        }
    }

    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("Timer App", style = MaterialTheme.typography.headlineMedium)
        Text("Time: ${seconds / 60}:${String.format("%02d", seconds % 60)}")
        Text("Status: ${if (isRunning) "Running" else "Stopped"}")
        Text("Laps: ${laps.size}")
        laps.takeLast(3).forEachIndexed { index, lap ->
            Text("Lap ${laps.size - 2 + index}: ${lap}s")
        }

        Button(onClick = { isRunning = !isRunning }, modifier = Modifier.padding(top = 16.dp)) {
            Text(if (isRunning) "Stop" else "Start")
        }
        Button(onClick = {
            laps = laps + seconds
            seconds = 0
        }) {
            Text("Lap")
        }
        Button(onClick = {
            seconds = 0
            laps = emptyList()
            isRunning = false
        }) {
            Text("Reset")
        }
    }
}
