package com.example.template

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.google.firebase.FirebaseApp
import com.google.firebase.crashlytics.FirebaseCrashlytics
import com.google.firebase.ktx.Firebase
import com.google.firebase.remoteconfig.FirebaseRemoteConfig
import com.google.firebase.remoteconfig.ktx.remoteConfig
import com.google.firebase.remoteconfig.ktx.remoteConfigSettings

// Remote Config: fetch feature flags without a release.
// Crashlytics: record non-fatal errors.
@Composable
fun RemoteConfigScreen(remoteConfig: FirebaseRemoteConfig, crashlytics: FirebaseCrashlytics) {
    var message by remember { mutableStateOf("Not fetched") }

    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("Remote Config & Crashlytics", style = MaterialTheme.typography.headlineMedium)
        Text("Banner: $message")

        Button(
            onClick = {
                remoteConfig.fetchAndActivate()
                    .addOnCompleteListener { task ->
                        message = if (task.isSuccessful) {
                            remoteConfig.getString("welcome_message")
                        } else {
                            "Fetch failed"
                        }
                    }
            },
            modifier = Modifier.fillMaxWidth().padding(vertical = 4.dp)
        ) { Text("Fetch Remote Config") }

        Button(
            onClick = {
                crashlytics.log("User tapped test crash button")
                crashlytics.recordException(RuntimeException("Test non-fatal"))
                message = "Non-fatal recorded"
            },
            modifier = Modifier.fillMaxWidth().padding(vertical = 4.dp)
        ) { Text("Record Test Exception") }
    }
}

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        FirebaseApp.initializeApp(this)

        val remoteConfig = Firebase.remoteConfig.apply {
            setConfigSettingsAsync(remoteConfigSettings {
                minimumFetchIntervalInSeconds = 3600
            })
            setDefaultsAsync(mapOf("welcome_message" to "Welcome!"))
        }
        val crashlytics = FirebaseCrashlytics.getInstance()

        setContent {
            MaterialTheme {
                RemoteConfigScreen(remoteConfig, crashlytics)
            }
        }
    }
}
