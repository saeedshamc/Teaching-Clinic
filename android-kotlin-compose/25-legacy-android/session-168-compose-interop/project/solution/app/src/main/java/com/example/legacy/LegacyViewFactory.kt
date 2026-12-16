package com.example.legacy

import android.content.Context
import android.widget.Button
import android.widget.LinearLayout
import android.widget.TextView
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.viewinterop.AndroidView

// A legacy-style custom view built with plain Android Views
class LegacyBannerView(context: Context) : LinearLayout(context) {
    private val label: TextView
    private val button: Button

    init {
        orientation = VERTICAL
        setPadding(32, 32, 32, 32)
        label = TextView(context).apply {
            text = "Legacy Banner"
            textSize = 20f
        }
        button = Button(context).apply {
            text = "Dismiss"
            setOnClickListener { visibility = GONE }
        }
        addView(label)
        addView(button)
    }
}

// Using a legacy View inside Compose via AndroidView
@Composable
fun LegacyBanner(modifier: Modifier = Modifier) {
    val context = LocalContext.current
    AndroidView(
        modifier = modifier,
        factory = { LegacyBannerView(it) },
        update = { /* update view state here on recomposition */ }
    )
}
