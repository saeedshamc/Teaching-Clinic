package com.example.template

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                ModifierDemo()
            }
        }
    }
}

@Composable
fun ModifierDemo() {
    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("Modifier Demo", style = MaterialTheme.typography.headlineMedium)

        // size + background + clip
        Box(
            modifier = Modifier
                .size(120.dp)
                .clip(RoundedCornerShape(16.dp))
                .background(Color(0xFF6750A4))
                .padding(16.dp),
            contentAlignment = Alignment.Center
        ) {
            Text("Box", color = Color.White)
        }

        // fillMaxWidth + height + padding
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .height(80.dp)
                .padding(top = 16.dp)
                .background(Color(0xFFE8DEF8))
                .padding(8.dp)
        ) {
            Text("Full width box")
        }

        // width + weight-like spacing
        Text(
            "Modifier chain: size → clip → background → padding",
            modifier = Modifier
                .width(200.dp)
                .padding(top = 16.dp)
        )
    }
}
