package com.example.template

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
import androidx.compose.runtime.derivedStateOf
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                StateDemo()
            }
        }
    }
}

@Composable
fun StateDemo() {
    // rememberSaveable — بعد از rotation حفظ می‌شود
    var count by rememberSaveable { mutableIntStateOf(0) }
    var name by rememberSaveable { mutableStateOf("کاربر") }

    // derivedStateOf — فقط وقتی count تغییر کند محاسبه می‌شود
    val doubled by remember { derivedStateOf { count * 2 } }
    val isEven by remember { derivedStateOf { count % 2 == 0 } }
    val label by remember { derivedStateOf { if (count > 10) "High" else "Low" } }

    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("rememberSaveable & derivedStateOf", style = MaterialTheme.typography.headlineMedium)
        Text("Count: $count (survives rotation)")
        Text("Name: $name")
        Text("Doubled: $doubled")
        Text("Is Even: $isEven")
        Text("Label: $label")

        Button(onClick = { count++ }, modifier = Modifier.padding(top = 8.dp)) {
            Text("Increment")
        }
        Button(onClick = { name = if (name == "کاربر") "مهمان" else "کاربر" }) {
            Text("Change Name")
        }
    }
}
