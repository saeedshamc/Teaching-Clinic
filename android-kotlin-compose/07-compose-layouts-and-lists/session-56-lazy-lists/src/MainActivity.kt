package com.example.template

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.Card
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                LazyListDemo()
            }
        }
    }
}

@Composable
fun LazyListDemo() {
    val items = (1..100).map { "Item $it" }
    val rows = (1..20).map { "Row $it" }

    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("Lazy Lists", style = MaterialTheme.typography.headlineMedium)

        Text("LazyRow:", style = MaterialTheme.typography.titleMedium,
            modifier = Modifier.padding(top = 16.dp))
        LazyRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            items(rows) { item ->
                Card(modifier = Modifier.padding(4.dp)) {
                    Text(item, modifier = Modifier.padding(12.dp))
                }
            }
        }

        Text("LazyColumn:", style = MaterialTheme.typography.titleMedium,
            modifier = Modifier.padding(top = 16.dp))
        LazyColumn(verticalArrangement = Arrangement.spacedBy(4.dp)) {
            items(items) { item ->
                Text(item, modifier = Modifier.padding(4.dp))
            }
        }
    }
}
