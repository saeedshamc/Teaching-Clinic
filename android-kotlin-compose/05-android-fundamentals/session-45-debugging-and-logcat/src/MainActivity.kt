package com.example.template

import android.os.Bundle
import android.util.Log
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

private const val TAG = "DebugDemo"

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        Log.d(TAG, "onCreate called")
        setContent {
            MaterialTheme {
                DebugDemo()
            }
        }
    }

    override fun onResume() {
        super.onResume()
        Log.d(TAG, "onResume called")
    }

    override fun onPause() {
        super.onPause()
        Log.d(TAG, "onPause called")
    }
}

@Composable
fun DebugDemo() {
    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("Debug Demo", style = MaterialTheme.typography.headlineMedium)
        Text("Check Logcat for lifecycle logs")

        Button(
            onClick = {
                Log.d(TAG, "Button clicked!")
                val result = computeSomething()
                Log.d(TAG, "Result: $result")
            },
            modifier = Modifier.padding(top = 16.dp)
        ) {
            Text("Log Something")
        }
    }
}

private fun computeSomething(): Int {
    Log.v(TAG, "computeSomething called")
    val result = (1..100).sum()
    Log.d(TAG, "Computed: $result")
    return result
}
