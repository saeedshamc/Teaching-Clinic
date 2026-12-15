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

// In a modularized project, these would be in separate modules:
// :app — presentation layer
// :domain — business logic
// :data — data sources
// :core — shared utilities

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                ModularizationDemo()
            }
        }
    }
}

@Composable
fun ModularizationDemo() {
    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("Modularization Demo", style = MaterialTheme.typography.headlineMedium)
        Text("In a real project, this app would be split into multiple Gradle modules:")
        Text("• :app — UI and navigation")
        Text("• :domain — models, use cases, repository interfaces")
        Text("• :data — repository implementations, data sources")
        Text("• :core — shared utilities, extensions, constants")
        Text("• :feature:patients — patient feature module")
        Text("• :feature:appointments — appointment feature module")
    }
}
