package com.example.template

import android.content.Intent
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp

class MainActivity : ComponentActivity() {

    private val items = listOf("Item 1", "Item 2", "Item 3", "Item 4")

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                var result by remember { mutableStateOf("") }

                val launcher = rememberLauncherForActivityResult(
                    ActivityResultContracts.StartActivityForResult()
                ) { res ->
                    if (res.resultCode == RESULT_OK) {
                        result = res.data?.getStringExtra("result") ?: ""
                    }
                }

                Scaffold { padding ->
                    Column(modifier = Modifier.padding(padding).padding(16.dp)) {
                        Text("Items", style = MaterialTheme.typography.headlineMedium)
                        LazyColumn {
                            items(items) { item ->
                                Button(
                                    onClick = {
                                        val intent = Intent(this@MainActivity, DetailActivity::class.java)
                                        intent.putExtra("item_name", item)
                                        launcher.launch(intent)
                                    },
                                    modifier = Modifier.padding(vertical = 4.dp)
                                ) {
                                    Text(item)
                                }
                            }
                        }
                        if (result.isNotEmpty()) {
                            Text("Result: $result", modifier = Modifier.padding(top = 16.dp))
                        }
                    }
                }
            }
        }
    }
}
