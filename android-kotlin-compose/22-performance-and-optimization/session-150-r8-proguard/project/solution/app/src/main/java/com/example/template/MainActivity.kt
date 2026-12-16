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
fun R8DemoScreen() {
    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("R8 & ProGuard demo", style = MaterialTheme.typography.headlineMedium)
        Text("Release build minifies this code")
        val serializer = PatientSerializer()
        val patient = PatientModel(1, "Sara")
        Text(serializer.serialize(patient))
    }
}

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme { R8DemoScreen() }
        }
    }
}
