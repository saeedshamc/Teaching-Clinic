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

class DetailActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val itemName = intent.getStringExtra("item_name") ?: "Unknown"
        setContent {
            MaterialTheme {
                DetailScreen(itemName) {
                    setResult(RESULT_OK, Intent().putExtra("result", "Selected: $itemName"))
                    finish()
                }
            }
        }
    }
}

@Composable
fun DetailScreen(itemName: String, onDone: () -> Unit) {
    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("Detail", style = MaterialTheme.typography.headlineMedium)
        Text("Item: $itemName", modifier = Modifier.padding(vertical = 16.dp))
        Button(onClick = onDone) {
            Text("Done")
        }
    }
}
