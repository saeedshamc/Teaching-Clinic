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
import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import androidx.lifecycle.viewmodel.compose.viewModel
import dagger.Binds
import dagger.Module
import dagger.Provides
import dagger.hilt.InstallIn
import dagger.hilt.components.SingletonComponent
import dagger.hilt.android.HiltAndroidApp
import dagger.hilt.android.lifecycle.HiltViewModel
import dagger.hilt.android.AndroidEntryPoint
import dagger.hilt.android.qualifiers.ApplicationContext
import dagger.multibindings.IntoSet
import dagger.multibindings.StringKey
import dagger.multibindings.IntoMap
import javax.inject.Inject
import javax.inject.Qualifier
import javax.inject.Singleton
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch

// ===== Qualifiers =====
@Qualifier
@Retention(AnnotationRetention.BINARY)
annotation class LocalDataSource

@Qualifier
@Retention(AnnotationRetention.BINARY)
annotation class RemoteDataSource

interface PatientDataSource {
    fun fetch(): String
}

class LocalPatientSource @Inject constructor() : PatientDataSource {
    override fun fetch() = "Local cache"
}

class RemotePatientSource @Inject constructor() : PatientDataSource {
    override fun fetch() = "Remote API"
}

@Module
@InstallIn(SingletonComponent::class)
abstract class DataSourceModule {
    @Binds
    @LocalDataSource
    abstract fun bindLocalSource(impl: LocalPatientSource): PatientDataSource

    @Binds
    @RemoteDataSource
    abstract fun bindRemoteSource(impl: RemotePatientSource): PatientDataSource
}

// ===== Scopes =====
@Singleton
class AppConfig @Inject constructor() {
    val appName = "Clinic App"
}

// ===== Multibindings =====
interface AnalyticsEvent {
    val name: String
}

class LoginEvent : AnalyticsEvent { override val name = "login" }
class LogoutEvent : AnalyticsEvent { override val name = "logout" }

@Module
@InstallIn(SingletonComponent::class)
object AnalyticsModule {
    @Provides
    @IntoSet
    fun provideLoginEvent(): AnalyticsEvent = LoginEvent()

    @Provides
    @IntoSet
    fun provideLogoutEvent(): AnalyticsEvent = LogoutEvent()
}

// ===== ViewModel using qualifiers and scopes =====
data class AdvancedUiState(
    val localData: String = "",
    val remoteData: String = "",
    val events: Set<String> = emptySet(),
    val appName: String = ""
)

@HiltViewModel
class AdvancedViewModel @Inject constructor(
    @LocalDataSource private val localSource: PatientDataSource,
    @RemoteDataSource private val remoteSource: PatientDataSource,
    events: Set<@JvmSuppressWildcards AnalyticsEvent>,
    private val appConfig: AppConfig
) : ViewModel() {
    private val _uiState = MutableStateFlow(AdvancedUiState())
    val uiState: StateFlow<AdvancedUiState> = _uiState.asStateFlow()

    init {
        viewModelScope.launch {
            _uiState.value = AdvancedUiState(
                localData = localSource.fetch(),
                remoteData = remoteSource.fetch(),
                events = events.map { it.name }.toSet(),
                appName = appConfig.appName
            )
        }
    }
}

@HiltAndroidApp
class ClinicApplication : android.app.Application()

@AndroidEntryPoint
class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                val viewModel: AdvancedViewModel = viewModel()
                val uiState by viewModel.uiState.collectAsState()

                Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
                    Text("Hilt Advanced", style = MaterialTheme.typography.headlineMedium)
                    Text("App: ${uiState.appName}")
                    Text("Local: ${uiState.localData}")
                    Text("Remote: ${uiState.remoteData}")
                    Text("Events: ${uiState.events.joinToString()}")
                }
            }
        }
    }
}
