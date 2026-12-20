package com.example.clinic

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.material3.MaterialTheme
import androidx.lifecycle.ViewModel
import androidx.lifecycle.ViewModelProvider
import com.example.core.data.InMemoryPatientRepository
import com.example.core.common.PatientRepository
import com.example.feature.patients.PatientScreen
import com.example.feature.patients.PatientViewModel

class PatientViewModelFactory : ViewModelProvider.Factory {
    @Suppress("UNCHECKED_CAST")
    override fun <T : ViewModel> create(modelClass: Class<T>): T {
        val repo: PatientRepository = InMemoryPatientRepository()
        return PatientViewModel(repo) as T
    }
}

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                PatientScreen(vm = androidx.lifecycle.viewmodel.compose.viewModel(
                    factory = PatientViewModelFactory()
                ))
            }
        }
    }
}
