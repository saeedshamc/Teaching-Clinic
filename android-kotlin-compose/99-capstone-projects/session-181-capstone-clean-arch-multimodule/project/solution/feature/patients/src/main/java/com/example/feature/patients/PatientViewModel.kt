package com.example.feature.patients

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.example.core.common.PatientRepository
import com.example.core.common.Result
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch

data class PatientUiState(
    val patients: List<com.example.core.common.Patient> = emptyList(),
    val isLoading: Boolean = false,
    val error: String? = null
)

class PatientViewModel(private val repo: PatientRepository) : ViewModel() {
    private val _uiState = MutableStateFlow(PatientUiState(isLoading = true))
    val uiState: StateFlow<PatientUiState> = _uiState.asStateFlow()

    init { load() }

    fun load() {
        viewModelScope.launch {
            _uiState.value = _uiState.value.copy(isLoading = true)
            when (val r = repo.getPatients()) {
                is Result.Success -> _uiState.value = PatientUiState(patients = r.data)
                is Result.Error -> _uiState.value = PatientUiState(error = r.message)
            }
        }
    }

    fun add(name: String, phone: String) {
        viewModelScope.launch {
            repo.addPatient(name, phone)
            load()
        }
    }
}
