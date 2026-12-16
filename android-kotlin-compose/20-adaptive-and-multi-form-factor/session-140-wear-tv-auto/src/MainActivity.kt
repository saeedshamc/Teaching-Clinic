package com.example.template

import android.os.Bundle
import android.view.KeyEvent
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.input.key.onKeyEvent
import androidx.compose.ui.unit.dp

// TV-style focus navigation with DPAD keys.
// On Android TV, the same Compose UI runs — the system delivers
// DPAD_CENTER as a click and arrow keys move focus between focusable items.
@Composable
fun TvBrowseScreen() {
    var focusIndex by remember { mutableIntStateOf(0) }
    val items = listOf("Featured", "Movies", "Series", "My List", "Settings")

    Row(modifier = Modifier.fillMaxSize().padding(24.dp)) {
        Column(
            verticalArrangement = Arrangement.spacedBy(8.dp),
            modifier = Modifier.width(200.dp)
        ) {
            items.forEachIndexed { index, title ->
                Button(
                    onClick = { focusIndex = index },
                    modifier = Modifier
                        .fillMaxWidth()
                        .onKeyEvent { event ->
                            if (event.nativeKeyEvent.action == KeyEvent.ACTION_DOWN) {
                                when (event.nativeKeyEvent.keyCode) {
                                    KeyEvent.KEYCODE_DPAD_DOWN -> {
                                        focusIndex = (focusIndex + 1) % items.size
                                        true
                                    }
                                    KeyEvent.KEYCODE_DPAD_UP -> {
                                        focusIndex = (focusIndex - 1 + items.size) % items.size
                                        true
                                    }
                                    else -> false
                                }
                            } else false
                        }
                ) {
                    Text(
                        title,
                        color = if (index == focusIndex)
                            MaterialTheme.colorScheme.primary
                        else MaterialTheme.colorScheme.onSurface
                    )
                }
            }
        }
        Column(modifier = Modifier.padding(start = 24.dp)) {
            Text("Now showing: ${items[focusIndex]}", style = MaterialTheme.typography.headlineSmall)
            Text("Use DPAD to navigate", style = MaterialTheme.typography.bodyMedium)
        }
    }
}

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                TvBrowseScreen()
            }
        }
    }
}
