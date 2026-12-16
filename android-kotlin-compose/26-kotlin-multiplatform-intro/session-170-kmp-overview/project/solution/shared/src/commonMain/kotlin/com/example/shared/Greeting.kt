package com.example.shared

import androidx.compose.material3.Text
import androidx.compose.runtime.Composable

expect fun platformName(): String

@Composable
fun SharedGreeting() {
    Text("Hello from ${platformName()} — shared Compose UI!")
}
