package com.example.template

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.datastore.preferences.core.booleanPreferencesKey
import androidx.datastore.preferences.core.edit
import androidx.datastore.preferences.core.intPreferencesKey
import androidx.datastore.preferences.core.longPreferencesKey
import androidx.datastore.preferences.core.stringPreferencesKey
import androidx.datastore.preferences.preferencesDataStore
import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import androidx.lifecycle.viewmodel.compose.viewModel
import androidx.lifecycle.viewmodel.initializer
import androidx.lifecycle.viewmodel.viewModelFactory
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.flow.map
import kotlinx.coroutines.launch

// DataStore instance
private val android.content.Context.dataStore by preferencesDataStore(name = "clinic_prefs")

// Keys
object PrefsKeys {
    val USER_NAME = stringPreferencesKey("user_name")
    val USER_AGE = intPreferencesKey("user_age")
    val IS_VIP = booleanPreferencesKey("is_vip")
    val LAST_LOGIN = longPreferencesKey("last_login")
    val THEME = stringPreferencesKey("theme")
}

// Data class for settings
data class UserSettings(
    val name: String = "",
    val age: Int = 0,
    val isVip: Boolean = false,
    val lastLogin: Long = 0L,
    val theme: String = "light"
)

// Repository
class SettingsRepository(private val context: android.content.Context) {
    val settings: Flow<UserSettings> = context.dataStore.data.map { prefs ->
        UserSettings(
            name = prefs[PrefsKeys.USER_NAME] ?: "",
            age = prefs[PrefsKeys.USER_AGE] ?: 0,
            isVip = prefs[PrefsKeys.IS_VIP] ?: false,
            lastLogin = prefs[PrefsKeys.LAST_LOGIN] ?: 0L,
            theme = prefs[PrefsKeys.THEME] ?: "light"
        )
    }

    suspend fun updateName(name: String) {
        context.dataStore.edit { prefs ->
            prefs[PrefsKeys.USER_NAME] = name
        }
    }

    suspend fun updateAge(age: Int) {
        context.dataStore.edit { prefs ->
            prefs[PrefsKeys.USER_AGE] = age
        }
    }

    suspend fun updateVipStatus(isVip: Boolean) {
        context.dataStore.edit { prefs ->
            prefs[PrefsKeys.IS_VIP] = isVip
        }
    }

    suspend fun updateTheme(theme: String) {
        context.dataStore.edit { prefs ->
            prefs[PrefsKeys.THEME] = theme
        }
    }

    suspend fun getSettingsOnce(): UserSettings {
        return settings.first()
    }
}

// UI State
data class SettingsUiState(
    val settings: UserSettings = UserSettings(),
    val isLoading: Boolean = true
)

// ViewModel
class SettingsViewModel(application: android.app.Application) : ViewModel() {
    private val repository = SettingsRepository(application)
    private val _uiState = MutableStateFlow(SettingsUiState())
    val uiState: StateFlow<SettingsUiState> = _uiState.asStateFlow()

    init {
        viewModelScope.launch {
            repository.settings.collect { settings ->
                _uiState.value = SettingsUiState(settings = settings, isLoading = false)
            }
        }
    }

    fun updateName(name: String) {
        viewModelScope.launch {
            repository.updateName(name)
        }
    }

    fun updateAge(age: Int) {
        viewModelScope.launch {
            repository.updateAge(age)
        }
    }

    fun updateVipStatus(isVip: Boolean) {
        viewModelScope.launch {
            repository.updateVipStatus(isVip)
        }
    }

    fun updateTheme(theme: String) {
        viewModelScope.launch {
            repository.updateTheme(theme)
        }
    }
}

@Composable
fun SettingsScreen(viewModel: SettingsViewModel) {
    val uiState by viewModel.uiState.collectAsState()

    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("DataStore Demo", style = MaterialTheme.typography.headlineMedium)
        Text("Name: ${uiState.settings.name}")
        Text("Age: ${uiState.settings.age}")
        Text("VIP: ${uiState.settings.isVip}")
        Text("Theme: ${uiState.settings.theme}")
    }
}

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                SettingsScreen(
                    viewModel = viewModel(factory = viewModelFactory {
                        initializer { SettingsViewModel(application) }
                    })
                )
            }
        }
    }
}
