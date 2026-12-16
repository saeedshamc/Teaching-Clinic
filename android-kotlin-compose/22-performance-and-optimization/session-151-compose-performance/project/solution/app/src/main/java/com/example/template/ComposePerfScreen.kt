package com.example.template

import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.derivedStateOf
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp

// Performance patterns in Compose:
//  - stable types (val-only data class)
//  - key in LazyColumn
//  - derivedStateOf for derived values
//  - remember for expensive computation
data class StableItem(val id: Int, val title: String)

@Composable
fun ComposePerfScreen() {
    var counter by remember { mutableIntStateOf(0) }
    var searchQuery by remember { mutableStateOf("") }

    val items = remember { (1..100).map { StableItem(it, "Item $it") } }

    // derivedStateOf: only recompute when searchQuery changes,
    // not on every recomposition triggered by counter
    val filtered by remember(items, searchQuery) {
        derivedStateOf {
            if (searchQuery.isBlank()) items
            else items.filter { it.title.contains(searchQuery, ignoreCase = true) }
        }
    }

    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("Counter: $counter")
        Text("Search: $searchQuery")
        Text("Results: ${filtered.size}")

        Row(modifier = Modifier.fillMaxWidth()) {
            androidx.compose.material3.Button(onClick = { counter++ }) {
                Text("Increment")
            }
        }

        androidx.compose.material3.OutlinedTextField(
            value = searchQuery,
            onValueChange = { searchQuery = it },
            label = { Text("Search") },
            modifier = Modifier.fillMaxWidth().padding(vertical = 8.dp)
        )

        LazyColumn(modifier = Modifier.weight(1f)) {
            items(filtered, key = { it.id }) { item ->
                // key prevents recomposition of unchanged items
                StableRow(item)
            }
        }
    }
}

@Composable
fun StableRow(item: StableItem) {
    Text(item.title, modifier = Modifier.padding(vertical = 4.dp))
}
