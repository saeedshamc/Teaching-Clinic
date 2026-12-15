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

// stable class — Compose می‌داند immutable است
@Stable
class User(val name: String, val age: Int)

// unstable class — Compose نمی‌تواند guarantee کند
class MutableUser(var name: String, var age: Int)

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
    val stableUser = remember { User("Ali", 30) }
    val unstableUser = remember { MutableUser("Sara", 25) }

    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("Recomposition & Stability", style = MaterialTheme.typography.headlineMedium)
        Text("Count: $count")
        Text("Stable user: ${stableUser.name}, ${stableUser.age}")
        Text("Unstable user: ${unstableUser.name}, ${unstableUser.age}")

        // stableUser تغییر نمی‌کند — recomposition skip می‌شود
        StableUserCard(stableUser)
        // unstableUser ممکن است recomposition شود
        UnstableUserCard(unstableUser)
    }
}

@Composable
fun StableUserCard(user: User) {
    Text("Stable: ${user.name}")
}

@Composable
fun UnstableUserCard(user: MutableUser) {
    Text("Unstable: ${user.name}")
}
