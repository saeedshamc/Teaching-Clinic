package com.example.template

import android.os.Bundle
import android.widget.Toast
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
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                ContextDemo()
            }
        }
    }
}

@Composable
fun ContextDemo() {
    val context = LocalContext.current
    val appContext = context.applicationContext

    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("Context Demo", style = MaterialTheme.typography.headlineMedium)
        Text("Context type: ${context.javaClass.simpleName}")
        Text("App context: ${appContext.javaClass.simpleName}")

        Button(
            onClick = {
                Toast.makeText(context, "Hello from Context!", Toast.LENGTH_SHORT).show()
            },
            modifier = Modifier.padding(top = 16.dp)
        ) {
            Text("Show Toast")
        }
    }
}
