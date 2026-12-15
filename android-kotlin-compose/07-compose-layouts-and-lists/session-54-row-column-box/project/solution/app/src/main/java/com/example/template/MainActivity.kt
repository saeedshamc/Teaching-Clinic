package com.example.template

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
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
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                LayoutDemo()
            }
        }
    }
}

@Composable
fun LayoutDemo() {
    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("Row / Column / Box", style = MaterialTheme.typography.headlineMedium)

        // Row
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .height(60.dp)
                .background(Color(0xFFE8DEF8), RoundedCornerShape(8.dp))
                .padding(8.dp),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text("Item 1")
            Text("Item 2")
            Text("Item 3")
        }

        // Column
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(top = 16.dp)
                .background(Color(0xFFEADDFF), RoundedCornerShape(8.dp))
                .padding(8.dp),
            verticalArrangement = Arrangement.spacedBy(4.dp)
        ) {
            Text("Row 1")
            Text("Row 2")
            Text("Row 3")
        }

        // Box — overlap
        Box(
            modifier = Modifier
                .size(120.dp)
                .padding(top = 16.dp)
                .background(Color(0xFFD0BCFF), RoundedCornerShape(8.dp)),
            contentAlignment = Alignment.Center
        ) {
            Text("Center", color = Color.White)
            Text(
                "TopStart",
                modifier = Modifier.align(Alignment.TopStart).padding(4.dp),
                style = MaterialTheme.typography.bodySmall
            )
            Text(
                "BottomEnd",
                modifier = Modifier.align(Alignment.BottomEnd).padding(4.dp),
                style = MaterialTheme.typography.bodySmall
            )
        }
    }
}
