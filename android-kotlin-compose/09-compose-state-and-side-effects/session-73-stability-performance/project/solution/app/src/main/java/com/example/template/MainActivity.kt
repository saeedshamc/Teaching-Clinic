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
import androidx.compose.runtime.Stable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp

@Stable
class StableUser(val name: String, val age: Int)

class UnstableUser(val name: String, val age: Int)

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                StabilityDemo()
            }
        }
    }
}

@Composable
fun StabilityDemo() {
    var count by remember { mutableStateOf(0) }
    val stableUser = remember { StableUser("Ali", 30) }
    val unstableUser = remember { UnstableUser("Reza", 25) }

    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("Stability Demo", style = MaterialTheme.typography.headlineMedium)
        Text("Count: $count")
        Text("Stable: ${stableUser.name} (${stableUser.age})")
        Text("Unstable: ${unstableUser.name} (${unstableUser.age})")
        Text("Note: @Stable prevents unnecessary recomposition")
    }
}
