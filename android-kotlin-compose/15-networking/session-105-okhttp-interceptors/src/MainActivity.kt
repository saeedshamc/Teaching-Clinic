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
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import okhttp3.Interceptor
import okhttp3.OkHttpClient
import okhttp3.Request
import okhttp3.Response
import okhttp3.logging.HttpLoggingInterceptor
import java.util.concurrent.TimeUnit

// Custom interceptor: adds auth header
class AuthInterceptor(private val token: String) : Interceptor {
    override fun intercept(chain: Interceptor.Chain): Response {
        val request = chain.request().newBuilder()
            .addHeader("Authorization", "Bearer $token")
            .addHeader("X-App-Version", "1.0")
            .build()
        return chain.proceed(request)
    }
}

// Custom interceptor: retry on failure
class RetryInterceptor(private val maxRetries: Int = 3) : Interceptor {
    override fun intercept(chain: Interceptor.Chain): Response {
        var lastException: Exception? = null
        repeat(maxRetries) {
            try {
                return chain.proceed(chain.request())
            } catch (e: Exception) {
                lastException = e
            }
        }
        throw lastException ?: Exception("Request failed")
    }
}

object NetworkClient {
    val okHttpClient: OkHttpClient by lazy {
        OkHttpClient.Builder()
            .addInterceptor(AuthInterceptor("demo-token"))
            .addInterceptor(RetryInterceptor())
            .addInterceptor(
                HttpLoggingInterceptor().apply {
                    level = HttpLoggingInterceptor.Level.BODY
                }
            )
            .connectTimeout(30, TimeUnit.SECONDS)
            .readTimeout(30, TimeUnit.SECONDS)
            .writeTimeout(30, TimeUnit.SECONDS)
            .build()
    }
}

class ApiService(private val client: OkHttpClient) {
    suspend fun fetchData(): String = withContext(Dispatchers.IO) {
        val request = Request.Builder()
            .url("https://jsonplaceholder.typicode.com/posts/1")
            .get()
            .build()
        client.newCall(request).execute().use { response ->
            if (response.isSuccessful) {
                response.body?.string() ?: "Empty response"
            } else {
                "Error: ${response.code}"
            }
        }
    }
}

data class NetworkUiState(
    val data: String = "",
    val isLoading: Boolean = false,
    val error: String? = null
)

class NetworkViewModel : ViewModel() {
    private val apiService = ApiService(NetworkClient.okHttpClient)
    private val _uiState = MutableStateFlow(NetworkUiState())
    val uiState: StateFlow<NetworkUiState> = _uiState.asStateFlow()

    init {
        loadData()
    }

    fun loadData() {
        viewModelScope.launch {
            _uiState.value = NetworkUiState(isLoading = true)
            try {
                val data = apiService.fetchData()
                _uiState.value = NetworkUiState(data = data.take(200))
            } catch (e: Exception) {
                _uiState.value = NetworkUiState(error = e.message)
            }
        }
    }
}

@Composable
fun NetworkScreen(viewModel: NetworkViewModel = viewModel()) {
    val uiState by viewModel.uiState.collectAsState()

    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("OkHttp Demo", style = MaterialTheme.typography.headlineMedium)
        Text("Loading: ${uiState.isLoading}")
        uiState.error?.let { Text("Error: $it") }
        Text(uiState.data)
    }
}

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                NetworkScreen()
            }
        }
    }
}
