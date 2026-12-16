package com.example.desktop

import androidx.compose.ui.window.Window
import androidx.compose.ui.window.application
import com.example.shared.SharedGreeting

fun main() = application {
    Window(onCloseRequest = ::exitApplication, title = "KMP Demo") {
        SharedGreeting()
    }
}
