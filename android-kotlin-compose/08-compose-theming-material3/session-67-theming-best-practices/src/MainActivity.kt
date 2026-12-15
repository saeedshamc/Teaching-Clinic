package com.example.template

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Button
import androidx.compose.material3.Card
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            AppTheme {
                BestPracticesDemo()
            }
        }
    }
}

// Best practice: theme در یک فایل جدا
@Composable
fun AppTheme(content: @Composable () -> Unit) {
    val darkTheme = isSystemInDarkTheme()
    MaterialTheme(
        colorScheme = if (darkTheme) DarkColors else LightColors,
        content = content
    )
}

private val LightColors = androidx.compose.material3.lightColorScheme(
    primary = Color(0xFF006874),
    secondary = Color(0xFF4A6267)
)

private val DarkColors = androidx.compose.material3.darkColorScheme(
    primary = Color(0xFF9CF1FF),
    secondary = Color(0xFFB0CBD0)
)

@Composable
fun BestPracticesDemo() {
    Surface(modifier = Modifier.fillMaxSize()) {
        Column(
            modifier = Modifier.fillMaxSize().padding(16.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            Text("Theming Best Practices", style = MaterialTheme.typography.headlineMedium)

            // DO: استفاده از theme colors
            Card {
                Column(modifier = Modifier.padding(16.dp)) {
                    Text("✅ از MaterialTheme.colorScheme استفاده کنید")
                    Text("❌ Color(0xFF006874) hardcode نکنید")
                    Text("❌ Color.Red hardcode نکنید")
                }
            }

            // DO: استفاده از theme typography
            Card {
                Column(modifier = Modifier.padding(16.dp)) {
                    Text("Display", style = MaterialTheme.typography.displaySmall)
                    Text("Headline", style = MaterialTheme.typography.headlineSmall)
                    Text("Body", style = MaterialTheme.typography.bodyMedium)
                }
            }

            // DO: استفاده از theme shapes
            Card(shape = MaterialTheme.shapes.large) {
                Text("Rounded corners from theme", modifier = Modifier.padding(16.dp))
            }

            // DO: consistent spacing
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                Button(onClick = {}) { Text("Primary") }
                TextButton(onClick = {}) { Text("Secondary") }
            }
        }
    }
}
