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
import androidx.compose.material3.TextField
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
                StateHoistingDemo()
            }
        }
    }
}

// State hoisted to parent — UDF pattern
@Composable
fun StateHoistingDemo() {
    var name by remember { mutableStateOf("") }
    var count by remember { mutableStateOf(0) }

    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("State Hoisting & UDF", style = MaterialTheme.typography.headlineMedium)

        // Stateless composable — receives state and callbacks
        NameInput(
            name = name,
            onNameChange = { name = it }
        )

        Counter(
            count = count,
            onIncrement = { count++ },
            onDecrement = { count-- }
        )
    }
}

// Stateless composable — no internal state
@Composable
fun NameInput(name: String, onNameChange: (String) -> Unit) {
    TextField(
        value = name,
        onValueChange = onNameChange,
        label = { Text("Name") },
        modifier = Modifier.padding(vertical = 8.dp)
    )
    Text("Hello, $name")
}

// Stateless counter — state hoisted
@Composable
fun Counter(count: Int, onIncrement: () -> Unit, onDecrement: () -> Unit) {
    Column {
        Text("Count: $count")
        Button(onClick = onIncrement) { Text("+") }
        Button(onClick = onDecrement) { Text("-") }
    }
}
