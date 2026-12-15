package com.example.template

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.background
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
import androidx.compose.material3.lightColorScheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            ClinicTheme {
                ThemedApp()
            }
        }
    }
}

// Custom theme colors
private val ClinicColors = ClinicColorScheme(
    primary = Color(0xFF006874),
    onPrimary = Color.White,
    primaryContainer = Color(0xFF9CF1FF),
    onPrimaryContainer = Color(0xFF001F24),
    secondary = Color(0xFF4A6267),
    onSecondary = Color.White,
    surface = Color(0xFFFAFDFC),
    onSurface = Color(0xFF191C1D),
    surfaceVariant = Color(0xFFDBE4E5),
    onSurfaceVariant = Color(0xFF3F4849),
    error = Color(0xFFBA1A1A),
    onError = Color.White
)

@Composable
fun ClinicTheme(content: @Composable () -> Unit) {
    MaterialTheme(
        colorScheme = lightColorScheme(
            primary = ClinicColors.primary,
            onPrimary = ClinicColors.onPrimary,
            primaryContainer = ClinicColors.primaryContainer,
            onPrimaryContainer = ClinicColors.onPrimaryContainer,
            secondary = ClinicColors.secondary,
            onSecondary = ClinicColors.onSecondary,
            surface = ClinicColors.surface,
            onSurface = ClinicColors.onSurface,
            surfaceVariant = ClinicColors.surfaceVariant,
            onSurfaceVariant = ClinicColors.onSurfaceVariant,
            error = ClinicColors.error,
            onError = ClinicColors.onError
        ),
        content = content
    )
}

@Composable
fun ThemedApp() {
    Surface(modifier = Modifier.fillMaxSize()) {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(16.dp),
            verticalArrangement = Arrangement.spacedBy(16.dp)
        ) {
            Text("Clinic Theme", style = MaterialTheme.typography.headlineMedium)
            Text("Material 3 with custom colors", style = MaterialTheme.typography.bodyMedium)

            // Color swatches
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                ColorSwatch("Primary", MaterialTheme.colorScheme.primary)
                ColorSwatch("PrimaryContainer", MaterialTheme.colorScheme.primaryContainer)
                ColorSwatch("Secondary", MaterialTheme.colorScheme.secondary)
                ColorSwatch("Surface", MaterialTheme.colorScheme.surface)
            }

            Card {
                Column(modifier = Modifier.padding(16.dp)) {
                    Text("Patient Card", style = MaterialTheme.typography.titleMedium)
                    Text("Card uses theme colors automatically")
                    Button(onClick = {}, modifier = Modifier.padding(top = 8.dp)) {
                        Text("Book Appointment")
                    }
                }
            }
        }
    }
}

@Composable
fun ColorSwatch(name: String, color: Color) {
    Column(horizontalAlignment = Alignment.CenterHorizontally) {
        Surface(
            modifier = Modifier.size(48.dp),
            color = color,
            shape = RoundedCornerShape(8.dp)
        ) {}
        Text(name, style = MaterialTheme.typography.bodySmall, modifier = Modifier.padding(top = 4.dp))
    }
}

// Simple color scheme data class
data class ClinicColorScheme(
    val primary: Color,
    val onPrimary: Color,
    val primaryContainer: Color,
    val onPrimaryContainer: Color,
    val secondary: Color,
    val onSecondary: Color,
    val surface: Color,
    val onSurface: Color,
    val surfaceVariant: Color,
    val onSurfaceVariant: Color,
    val error: Color,
    val onError: Color
)
