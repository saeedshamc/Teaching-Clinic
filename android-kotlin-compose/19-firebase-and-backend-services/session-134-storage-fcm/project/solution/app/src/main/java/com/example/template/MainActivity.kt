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
import com.google.firebase.ktx.Firebase
import com.google.firebase.messaging.FirebaseMessaging
import com.google.firebase.storage.FirebaseStorage
import com.google.firebase.storage.ktx.storage
import java.util.UUID

// Firebase Storage upload + FCM token retrieval.
// For a real upload you need a file Uri — here we demonstrate the API surface.
@Composable
fun StorageFcmScreen(storage: FirebaseStorage, messaging: FirebaseMessaging) {
    var status by remember { mutableStateOf("Ready") }

    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("Storage & FCM", style = MaterialTheme.typography.headlineMedium)
        Text("Status: $status")

        Button(
            onClick = {
                // Example: upload a byte array to Storage
                val ref = storage.reference.child("uploads/${UUID.randomUUID()}.txt")
                ref.putBytes("Hello Firebase".toByteArray())
                    .addOnSuccessListener {
                        status = "Upload success: ${it.bytesTransferred} bytes"
                    }
                    .addOnFailureListener { e ->
                        status = "Upload failed: ${e.message}"
                    }
            },
            modifier = Modifier.fillMaxWidth().padding(vertical = 4.dp)
        ) { Text("Upload to Storage") }

        Button(
            onClick = {
                messaging.token
                    .addOnSuccessListener { token ->
                        status = "FCM token: ${token.take(20)}..."
                    }
                    .addOnFailureListener { e ->
                        status = "FCM failed: ${e.message}"
                    }
            },
            modifier = Modifier.fillMaxWidth().padding(vertical = 4.dp)
        ) { Text("Get FCM Token") }
    }
}

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        FirebaseApp.initializeApp(this)
        val storage = Firebase.storage
        val messaging = FirebaseMessaging.getInstance()
        setContent {
            MaterialTheme {
                StorageFcmScreen(storage, messaging)
            }
        }
    }
}
