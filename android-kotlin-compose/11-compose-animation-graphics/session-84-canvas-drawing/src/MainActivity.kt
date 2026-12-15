package com.example.template

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.drawscope.DrawScope
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.unit.dp

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                CanvasDemo()
            }
        }
    }
}

@Composable
fun CanvasDemo() {
    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("Canvas Demo", style = MaterialTheme.typography.headlineMedium)

        // Basic shapes
        Canvas(
            modifier = Modifier
                .fillMaxWidth()
                .height(200.dp)
                .padding(top = 16.dp)
        ) {
            // Background
            drawRect(color = Color.LightGray)

            // Circle
            drawCircle(
                color = Color.Blue,
                radius = 40.dp.toPx(),
                center = Offset(100.dp.toPx(), 80.dp.toPx())
            )

            // Rectangle
            drawRect(
                color = Color.Red,
                topLeft = Offset(200.dp.toPx(), 40.dp.toPx()),
                size = Size(100.dp.toPx(), 80.dp.toPx())
            )

            // Line
            drawLine(
                color = Color.Green,
                start = Offset(50.dp.toPx(), 150.dp.toPx()),
                end = Offset(300.dp.toPx(), 150.dp.toPx()),
                strokeWidth = 5.dp.toPx()
            )

            // Triangle
            val path = Path().apply {
                moveTo(350.dp.toPx(), 50.dp.toPx())
                lineTo(400.dp.toPx(), 150.dp.toPx())
                lineTo(300.dp.toPx(), 150.dp.toPx())
                close()
            }
            drawPath(path, color = Color.Yellow)
        }

        // Custom drawing with DrawScope
        Canvas(
            modifier = Modifier
                .fillMaxWidth()
                .height(150.dp)
                .padding(top = 16.dp)
        ) {
            drawCustomWave()
        }
    }
}

fun DrawScope.drawCustomWave() {
    val path = Path().apply {
        moveTo(0f, size.height / 2)
        for (x in 0..size.width.toInt() step 10) {
            val y = size.height / 2 + kotlin.math.sin(x * 0.05f) * 30
            lineTo(x.toFloat(), y)
        }
    }
    drawPath(path, color = Color.Magenta, style = Stroke(width = 4.dp.toPx()))
}
