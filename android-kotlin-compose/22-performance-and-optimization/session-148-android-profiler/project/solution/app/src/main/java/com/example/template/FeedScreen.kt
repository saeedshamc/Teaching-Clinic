package com.example.template

import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.produceState
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import kotlinx.coroutines.delay

// Performance-demo app: a list that loads "heavy" items.
// Use Android Profiler (CPU / Memory / Energy) to observe recomposition
// and allocations while scrolling.
data class FeedItem(val id: Int, val title: String, val body: String)

@Composable
fun FeedScreen() {
    // Simulate expensive derivation on each recomposition
    val items by produceState(initialValue = emptyList<FeedItem>()) {
        delay(300)
        value = (1..200).map { i ->
            FeedItem(i, "Item $i", "Description for item $i " + "x".repeat(40))
        }
    }

    LazyColumn(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        items(items, key = { it.id }) { item ->
            FeedRow(item)
        }
    }
}

@Composable
fun FeedRow(item: FeedItem) {
    // NOTE: formatting inside composition allocates on every recomposition.
    // For real apps, precompute or hoist this out.
    val display = remember(item.id) { "${item.title} — ${item.body.take(30)}" }
    Column(modifier = Modifier.padding(vertical = 8.dp)) {
        Text(display, style = androidx.compose.material3.MaterialTheme.typography.bodyLarge)
    }
}
