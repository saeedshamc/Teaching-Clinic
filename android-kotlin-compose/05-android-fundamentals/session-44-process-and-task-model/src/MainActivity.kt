package com.example.template

import android.content.Intent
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
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                TaskDemo()
            }
        }
    }
}

@Composable
fun TaskDemo() {
    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("Task Model", style = MaterialTheme.typography.headlineMedium)
        Text("launchMode: standard (default)")
        Text("taskAffinity: default")

        Button(
            onClick = {
                val intent = Intent(Intent.ACTION_MAIN).apply {
                    addCategory(Intent.CATEGORY_LAUNCHER)
                }
                // startActivity(intent) — demo only
            },
            modifier = Modifier.padding(top = 16.dp)
        ) {
            Text("Launch with FLAG_ACTIVITY_NEW_TASK")
        }
    }
}
