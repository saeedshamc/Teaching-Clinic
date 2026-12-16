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

@Composable
fun FlavorsScreen() {
    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("Build Flavors", style = MaterialTheme.typography.headlineMedium)
        Text("Flavor: ${FlavorConfig.TIER}")
        Text("Premium: ${com.example.template.BuildConfig.IS_PREMIUM}")
        Text("Max patients: ${com.example.template.BuildConfig.MAX_PATIENTS}")
    }
}

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent { MaterialTheme { FlavorsScreen() } }
    }
}
