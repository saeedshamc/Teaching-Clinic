package com.example.legacy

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

@Composable
fun InteropScreen() {
    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("Compose UI", style = MaterialTheme.typography.headlineMedium)
        Text("Below is a legacy Android View hosted in Compose:")
        LegacyBanner()
        Text("This is the migration bridge — AndroidView lets you embed")
        Text("existing custom Views without rewriting them.")
    }
}

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent { MaterialTheme { InteropScreen() } }
    }
}
