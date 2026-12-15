package com.example.template

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.compose.ui.layout.Layout
import androidx.compose.ui.unit.Constraints
import kotlin.math.roundToInt

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                CustomLayoutDemo()
            }
        }
    }
}

// Custom layout — Flow-like horizontal wrap
@Composable
fun FlowRow(
    modifier: Modifier = Modifier,
    horizontalSpacing: androidx.compose.ui.unit.Dp = 0.dp,
    verticalSpacing: androidx.compose.ui.unit.Dp = 0.dp,
    content: @Composable () -> Unit
) {
    Layout(content = content, modifier = modifier) { measurables, constraints ->
        val horizontalSpacingPx = horizontalSpacing.roundToPx()
        val verticalSpacingPx = verticalSpacing.roundToPx()

        val placeables = measurables.map { it.measure(constraints) }

        var x = 0
        var y = 0
        var maxY = 0

        layout(constraints.maxWidth, constraints.maxHeight) {
            placeables.forEach { placeable ->
                if (x + placeable.width > constraints.maxWidth && x > 0) {
                    x = 0
                    y += maxY + verticalSpacingPx
                    maxY = 0
                }
                placeable.placeRelative(x, y)
                x += placeable.width + horizontalSpacingPx
                maxY = maxOf(maxY, placeable.height)
            }
        }
    }
}

@Composable
fun CustomLayoutDemo() {
    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("Custom Layout", style = MaterialTheme.typography.headlineMedium)

        FlowRow(
            horizontalSpacing = 8.dp,
            verticalSpacing = 8.dp,
            modifier = Modifier.padding(top = 16.dp)
        ) {
            (1..10).forEach { i ->
                Text(
                    "Item $i",
                    modifier = Modifier.padding(4.dp),
                    style = MaterialTheme.typography.bodyMedium
                )
            }
        }
    }
}
