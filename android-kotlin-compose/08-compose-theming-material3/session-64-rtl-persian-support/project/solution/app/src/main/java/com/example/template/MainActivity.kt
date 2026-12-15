package com.example.template

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material.icons.automirrored.filled.ArrowForward
import androidx.compose.material.icons.filled.Send
import androidx.compose.material3.Card
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalLayoutDirection
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.unit.dp

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                // Force RTL for demo — در اپ واقعی system locale تعیین می‌کند
                Surface(modifier = Modifier.fillMaxSize()) {
                    PersianApp()
                }
            }
        }
    }
}

@Composable
fun PersianApp() {
    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("پشتیبانی فارسی", style = MaterialTheme.typography.headlineMedium)
        Text("اپلیکیشن شما به‌طور خودکار RTL می‌شود", style = MaterialTheme.typography.bodyMedium)

        // Row در RTL — اولین element سمت راست
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(vertical = 16.dp),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            IconButton(onClick = {}) {
                Icon(Icons.AutoMirrored.Filled.ArrowBack, contentDescription = "بازگشت")
            }
            Text("عنوان صفحه", style = MaterialTheme.typography.titleLarge)
            IconButton(onClick = {}) {
                Icon(Icons.AutoMirrored.Filled.ArrowForward, contentDescription = "بعدی")
            }
        }

        Card(modifier = Modifier.fillMaxWidth()) {
            Row(
                modifier = Modifier.fillMaxWidth().padding(16.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                Icon(Icons.Filled.Send, contentDescription = "ارسال")
                Text("پیام شما اینجا نمایش داده می‌شود", modifier = Modifier.padding(start = 16.dp))
            }
        }

        // LayoutDirection check
        val layoutDirection = LocalLayoutDirection.current
        Text(
            "LayoutDirection: $layoutDirection",
            style = MaterialTheme.typography.bodySmall,
            modifier = Modifier.padding(top = 16.dp)
        )
    }
}
