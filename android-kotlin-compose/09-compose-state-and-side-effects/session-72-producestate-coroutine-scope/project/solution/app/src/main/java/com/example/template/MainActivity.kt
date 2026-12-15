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
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.produceState
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                ProduceStateDemo()
            }
        }
    }
}

@Composable
fun ProduceStateDemo() {
    var count by remember { mutableIntStateOf(0) }
    var manualCount by remember { mutableIntStateOf(0) }
    val scope = rememberCoroutineScope()

    // produceState — produce state from coroutine
    val loadedData by produceState(initialValue = "Loading...") {
        delay(2000)
        value = "Data loaded!"
    }

    // produceState با key
    val userData by produceState(initialValue = "Loading user $count...") {
        delay(1000)
        value = "User $count loaded"
    }

    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("produceState Demo", style = MaterialTheme.typography.headlineMedium)
        Text("Loaded: $loadedData")
        Text("User: $userData")
        Text("Manual: $manualCount")

        Button(onClick = { count++ }, modifier = Modifier.padding(top = 16.dp)) {
            Text("Increment")
        }
        Button(onClick = {
            scope.launch {
                delay(1000)
                manualCount++
            }
        }) {
            Text("Manual coroutine")
        }
    }
}
