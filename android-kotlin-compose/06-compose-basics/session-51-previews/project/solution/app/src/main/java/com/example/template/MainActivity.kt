package com.example.template

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Card
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                PreviewDemo()
            }
        }
    }
}

@Composable
fun PreviewDemo() {
    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        ProfileCard(name = "Ali", role = "Developer", isActive = true)
        ProfileCard(name = "Sara", role = "Designer", isActive = false)
    }
}

@Composable
fun ProfileCard(name: String, role: String, isActive: Boolean) {
    Card(modifier = Modifier.padding(vertical = 4.dp)) {
        Column(modifier = Modifier.padding(16.dp)) {
            Text(name, style = MaterialTheme.typography.titleMedium)
            Text(role, style = MaterialTheme.typography.bodyMedium)
            Text(
                if (isActive) "Active" else "Inactive",
                color = if (isActive) MaterialTheme.colorScheme.primary
                        else MaterialTheme.colorScheme.onSurfaceVariant,
                style = MaterialTheme.typography.bodySmall
            )
        }
    }
}

// Previewها
@Preview(showBackground = true, name = "Light")
@Composable
fun ProfileCardPreview() {
    MaterialTheme {
        ProfileCard(name = "Ali", role = "Developer", isActive = true)
    }
}

@Preview(showBackground = true, name = "Dark", uiMode = android.content.res.Configuration.UI_MODE_NIGHT_YES)
@Composable
fun ProfileCardDarkPreview() {
    MaterialTheme {
        ProfileCard(name = "Sara", role = "Designer", isActive = false)
    }
}

@Preview(showBackground = true, name = "Large Font", fontScale = 1.5f)
@Composable
fun ProfileCardLargeFontPreview() {
    MaterialTheme {
        ProfileCard(name = "Ali", role = "Developer", isActive = true)
    }
}
