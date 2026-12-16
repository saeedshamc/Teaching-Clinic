package com.example.template

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.google.firebase.FirebaseApp
import com.google.firebase.firestore.FirebaseFirestore
import com.google.firebase.firestore.ktx.firestore
import com.google.firebase.ktx.Firebase

data class Patient(val name: String = "", val age: Int = 0)

// Firestore: write and listen to a "patients" collection.
@Composable
fun FirestoreScreen(db: FirebaseFirestore) {
    var name by remember { mutableStateOf("") }
    var patients by remember { mutableStateOf<List<Pair<String, Patient>>>(emptyList()) }

    // Listen for real-time updates
    androidx.compose.runtime.LaunchedEffect(Unit) {
        db.collection("patients").addSnapshotListener { snapshot, _ ->
            patients = snapshot?.documents?.map { doc ->
                doc.id to (doc.toObject(Patient::class.java) ?: Patient())
            } ?: emptyList()
        }
    }

    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("Firestore", style = MaterialTheme.typography.headlineMedium)

        OutlinedTextField(
            value = name,
            onValueChange = { name = it },
            label = { Text("Patient name") },
            modifier = Modifier.fillMaxWidth().padding(vertical = 4.dp)
        )

        Button(
            onClick = {
                db.collection("patients").add(Patient(name = name, age = 30))
                name = ""
            },
            modifier = Modifier.fillMaxWidth().padding(vertical = 4.dp)
        ) { Text("Add Patient") }

        LazyColumn(modifier = Modifier.fillMaxSize()) {
            items(patients) { (id, patient) ->
                Text("${patient.name} (age ${patient.age}) — $id")
            }
        }
    }
}

class MainActivity : ComponentActivity() {
    private lateinit var db: FirebaseFirestore

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        FirebaseApp.initializeApp(this)
        db = Firebase.firestore
        setContent {
            MaterialTheme {
                FirestoreScreen(db)
            }
        }
    }
}
