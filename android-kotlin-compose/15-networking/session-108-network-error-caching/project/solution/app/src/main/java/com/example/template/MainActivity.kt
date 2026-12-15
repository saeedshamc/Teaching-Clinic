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
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch
import kotlinx.serialization.Serializable
import retrofit2.Retrofit
import retrofit2.http.GET
import com.jakewharton.retrofit2.converter.kotlinx.serialization.asConverterFactory
import okhttp3.MediaType.Companion.toMediaType
import okhttp3.OkHttpClient
import java.io.IOException
import java.net.SocketTimeoutException
import java.net.UnknownHostException

@Serializable
data class Post(
    val userId: Int,
    val id: Int,
    val title: String,
    val body: String
)

interface PostApi {
    @GET("posts")
    suspend fun getPosts(): List<Post>
}

// Sealed result type
sealed interface Result<out T> {
    data class Success<T>(val data: T) : Result<T>
    data class Error(val message: String, val cause: Throwable? = null) : Result<Nothing>
    data object Loading : Result<Nothing>
}

// Error classifier
fun classifyError(e: Throwable): String = when (e) {
    is UnknownHostException -> "No internet connection"
    is SocketTimeoutException -> "Request timed out"
    is IOException -> "Network error: ${e.message}"
    else -> "Unexpected error: ${e.message}"
}

// In-memory cache
class PostCache {
    private val cache = mutableMapOf<String, List<Post>>()

    fun get(key: String): List<Post>? = cache[key]
    fun put(key: String, posts: List<Post>) {
        cache[key] = posts
    }
    fun clear() = cache.clear()
}

// Repository with cache
class PostRepository(
    private val api: PostApi,
    private val cache: PostCache = PostCache()
) {
    suspend fun getPosts(): Result<List<Post>> {
        // Try network first
        return try {
            val posts = api.getPosts()
            cache.put("posts", posts)
            Result.Success(posts)
        } catch (e: Exception) {
            // Fallback to cache
            val cached = cache.get("posts")
            if (cached != null) {
                Result.Success(cached)
            } else {
                Result.Error(classifyError(e), e)
            }
        }
    }
}

object ApiClient {
    private const val BASE_URL = "https://jsonplaceholder.typicode.com/"

    val api: PostApi by lazy {
        Retrofit.Builder()
            .baseUrl(BASE_URL)
            .addConverterFactory(
                kotlinx.serialization.json.Json.asConverterFactory("application/json".toMediaType())
            )
            .build()
            .create(PostApi::class.java)
    }
}

data class CachedUiState(
    val posts: List<Post> = emptyList(),
    val isLoading: Boolean = false,
    val error: String? = null,
    val fromCache: Boolean = false
)

class CachedViewModel : ViewModel() {
    private val repository = PostRepository(ApiClient.api)
    private val _uiState = MutableStateFlow(CachedUiState())
    val uiState: StateFlow<CachedUiState> = _uiState.asStateFlow()

    init {
        loadPosts()
    }

    fun loadPosts() {
        viewModelScope.launch {
            _uiState.value = CachedUiState(isLoading = true)
            when (val result = repository.getPosts()) {
                is Result.Success -> {
                    _uiState.value = CachedUiState(
                        posts = result.data,
                        fromCache = false
                    )
                }
                is Result.Error -> {
                    _uiState.value = CachedUiState(error = result.message)
                }
                Result.Loading -> { }
            }
        }
    }
}

@Composable
fun CachedScreen(viewModel: CachedViewModel = viewModel()) {
    val uiState by viewModel.uiState.collectAsState()

    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("Error Handling & Cache", style = MaterialTheme.typography.headlineMedium)
        Text("Loading: ${uiState.isLoading}")
        uiState.error?.let { Text("Error: $it") }
        if (uiState.fromCache) Text("From cache")
        uiState.posts.take(5).forEach { post ->
            Text("${post.id}: ${post.title}", modifier = Modifier.padding(vertical = 4.dp))
        }
    }
}

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                CachedScreen()
            }
        }
    }
}
