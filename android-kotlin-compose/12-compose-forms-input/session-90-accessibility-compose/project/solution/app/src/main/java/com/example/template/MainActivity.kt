package com.example.template

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Add
import androidx.compose.material.icons.filled.Favorite
import androidx.compose.material.icons.filled.Share
import androidx.compose.material3.FloatingActionButton
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.heading
import androidx.compose.ui.semantics.role
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.unit.dp

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                AccessibilityDemo()
            }
        }
    }
}

@Composable
fun AccessibilityDemo() {
    var count by remember { mutableIntStateOf(0) }
    var liked by remember { mutableStateOf(false) }

    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        // Heading for screen readers
        Text(
            "Accessibility Demo",
            style = MaterialTheme.typography.headlineMedium,
            modifier = Modifier.semantics { heading() }
        )

        // Icon button with content description
        Row(modifier = Modifier.padding(top = 16.dp)) {
            IconButton(
                onClick = { liked = !liked },
                modifier = Modifier.semantics {
                    contentDescription = if (liked) "Unlike" else "Like"
                }
            ) {
                Icon(
                    Icons.Default.Favorite,
                    contentDescription = null,
                    tint = if (liked) MaterialTheme.colorScheme.error else MaterialTheme.colorScheme.onSurface
                )
            }

            IconButton(
                onClick = { count++ },
                modifier = Modifier.semantics {
                    contentDescription = "Share"
                }
            ) {
                Icon(Icons.Default.Share, contentDescription = null)
            }
        }

        // Custom clickable with role
        Surface(
            modifier = Modifier
                .padding(top = 16.dp)
                .size(100.dp)
                .clickable { count++ }
                .semantics {
                    contentDescription = "Increment counter"
                    role = Role.Button
                },
            shape = CircleShape,
            color = MaterialTheme.colorScheme.primaryContainer
        ) {
            Column(
                modifier = Modifier.padding(8.dp),
                horizontalAlignment = Alignment.CenterHorizontally
            ) {
                Text("Count: $count", style = MaterialTheme.typography.titleMedium)
            }
        }

        // FAB with proper semantics
        FloatingActionButton(
            onClick = { count++ },
            modifier = Modifier
                .padding(top = 16.dp)
                .semantics { contentDescription = "Add item" }
        ) {
            Icon(Icons.Default.Add, contentDescription = null)
        }
    }
}
