package com.example.template

import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.os.Build
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import androidx.core.app.ActivityCompat
import androidx.core.app.NotificationCompat
import androidx.core.app.NotificationManagerCompat
import androidx.core.content.ContextCompat

// ===== Notification Helper =====
class NotificationHelper(private val context: Context) {
    private val notificationManager = NotificationManagerCompat.from(context)

    init {
        createNotificationChannels()
    }

    private fun createNotificationChannels() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            val channels = listOf(
                NotificationChannel(
                    CHANNEL_GENERAL,
                    "General",
                    NotificationManager.IMPORTANCE_DEFAULT
                ).apply { description = "General notifications" },
                NotificationChannel(
                    CHANNEL_ALERTS,
                    "Alerts",
                    NotificationManager.IMPORTANCE_HIGH
                ).apply { description = "Important alerts" },
                NotificationChannel(
                    CHANNEL_BACKGROUND,
                    "Background",
                    NotificationManager.IMPORTANCE_LOW
                ).apply { description = "Background work" }
            )
            channels.forEach { channel ->
                val manager = context.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
                manager.createNotificationChannel(channel)
            }
        }
    }

    fun showSimpleNotification(title: String, text: String) {
        val notification = NotificationCompat.Builder(context, CHANNEL_GENERAL)
            .setSmallIcon(android.R.drawable.ic_dialog_info)
            .setContentTitle(title)
            .setContentText(text)
            .setPriority(NotificationCompat.PRIORITY_DEFAULT)
            .setAutoCancel(true)
            .build()

        notificationManager.notify(NOTIFICATION_ID_SIMPLE, notification)
    }

    fun showBigTextNotification(title: String, text: String) {
        val notification = NotificationCompat.Builder(context, CHANNEL_ALERTS)
            .setSmallIcon(android.R.drawable.ic_dialog_alert)
            .setContentTitle(title)
            .setStyle(NotificationCompat.BigTextStyle().bigText(text))
            .setPriority(NotificationCompat.PRIORITY_HIGH)
            .setAutoCancel(true)
            .build()

        notificationManager.notify(NOTIFICATION_ID_BIG, notification)
    }

    fun showActionNotification(title: String, text: String) {
        val intent = Intent(context, MainActivity::class.java)
        val pendingIntent = PendingIntent.getActivity(
            context, 0, intent,
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )

        val notification = NotificationCompat.Builder(context, CHANNEL_GENERAL)
            .setSmallIcon(android.R.drawable.ic_dialog_info)
            .setContentTitle(title)
            .setContentText(text)
            .setContentIntent(pendingIntent)
            .addAction(android.R.drawable.ic_menu_view, "View", pendingIntent)
            .setAutoCancel(true)
            .build()

        notificationManager.notify(NOTIFICATION_ID_ACTION, notification)
    }

    fun cancelNotification(id: Int) {
        notificationManager.cancel(id)
    }

    companion object {
        const val CHANNEL_GENERAL = "general_channel"
        const val CHANNEL_ALERTS = "alerts_channel"
        const val CHANNEL_BACKGROUND = "background_channel"
        const val NOTIFICATION_ID_SIMPLE = 1
        const val NOTIFICATION_ID_BIG = 2
        const val NOTIFICATION_ID_ACTION = 3
    }
}

// ===== UI =====
@Composable
fun NotificationScreen() {
    val context = LocalContext.current
    val helper = NotificationHelper(context)

    val requestPermission = androidx.activity.compose.rememberLauncherForActivityResult(
        ActivityResultContracts.RequestPermission()
    ) { granted ->
        if (granted) {
            helper.showSimpleNotification("Welcome", "Notifications enabled!")
        }
    }

    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("Notifications Demo", style = MaterialTheme.typography.headlineMedium)

        Button(
            onClick = {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
                    if (ContextCompat.checkSelfPermission(context, android.Manifest.permission.POST_NOTIFICATIONS)
                        == PackageManager.PERMISSION_GRANTED
                    ) {
                        helper.showSimpleNotification("Test", "Simple notification")
                    } else {
                        requestPermission.launch(android.Manifest.permission.POST_NOTIFICATIONS)
                    }
                } else {
                    helper.showSimpleNotification("Test", "Simple notification")
                }
            },
            modifier = Modifier.padding(vertical = 8.dp)
        ) {
            Text("Simple Notification")
        }

        Button(
            onClick = { helper.showBigTextNotification("Alert", "This is a long notification text that will be displayed with BigTextStyle for expanded view.") },
            modifier = Modifier.padding(vertical = 8.dp)
        ) {
            Text("Big Text Notification")
        }

        Button(
            onClick = { helper.showActionNotification("Action", "Notification with action button") },
            modifier = Modifier.padding(vertical = 8.dp)
        ) {
            Text("Action Notification")
        }

        Button(onClick = { helper.cancelNotification(NotificationHelper.NOTIFICATION_ID_SIMPLE) }) {
            Text("Cancel Notification")
        }
    }
}

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                NotificationScreen()
            }
        }
    }
}
