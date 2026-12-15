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
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch
import kotlinx.serialization.Serializable
import retrofit2.Retrofit
import retrofit2.http.GET
import com.jakewharton.retrofit2.converter.kotlinx.serialization.asConverterFactory
import okhttp3.MediaType.Companion.toMediaType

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

// Local data source (simulates Room/DataStore)
class LocalPostStore {
    private val posts = mutableMapOf<Int, Post>()
    private val _postsFlow = MutableStateFlow<List<Post>>(emptyList())
    val postsFlow: StateFlow<List<Post>> = _postsFlow.asStateFlow()

    fun getAll(): List<Post> = posts.values.toList()
    fun insertAll(newPosts: List<Post>) {
        posts.clear()
        newPosts.forEach { posts[it.id] = it }
        _postsFlow.value = posts.values.toList()
    }
    fun isEmpty() = posts.isEmpty()
}

// Remote data source
class RemotePostSource(private val api: PostApi) {
    suspend fun fetchPosts(): List<Post> = api.getPosts()
}

// Offline-first repository
class OfflineFirstRepository(
    private val localStore: LocalPostStore,
    private val remoteSource: RemotePostSource
) {
    val postsFlow: StateFlow<List<Post>> = localStore.postsFlow

    // Emit local data immediately, then sync with network
    suspend fun refreshPosts() {
        // 1. Emit local data (already in postsFlow)
        // 2. Fetch from network
        try {
            val remotePosts = remoteSource.fetchPosts()
            // 3. Save to local store
            localStore.insertAll(remotePosts)
            // postsFlow automatically updated
        } catch (e: Exception) {
            // Keep showing local data, log error
            println("Sync failed: ${e.message}")
        }
    }

    suspend fun getPosts(): List<Post> {
        // Try network first, fallback to local
        return try {
            val posts = remoteSource.fetchPosts()
            localStore.insertAll(posts)
            posts
        } catch (e: Exception) {
            localStore.getAll()
        }
    }
}

data class OfflineUiState(
    val posts: List<Post> = emptyList(),
    val isLoading: Boolean = false,
    val isSyncing: Boolean = false,
    val hasLocalData: Boolean = false
)

class OfflineViewModel : ViewModel() {
    private val localStore = LocalPostStore()
    private val remoteSource = RemotePostSource(ApiClient.api)
    private val repository = OfflineFirstRepository(localStore, remoteSource)

    private val _uiState = MutableStateFlow(OfflineUiState())
    val uiState: StateFlow<OfflineUiState> = _uiState.asStateFlow()

    init {
        viewModelScope.launch {
            // Observe local store
            repository.postsFlow.collect { posts ->
                _uiState.value = _uiState.value.copy(
                    posts = posts,
                    hasLocalData = posts.isNotEmpty()
                )
            }
        }
        refresh()
    }

    fun refresh() {
        viewModelScope.launch {
            _uiState.value = _uiState.value.copy(isSyncing = true)
            repository.refreshPosts()
            _uiState.value = _uiState.value.copy(isSyncing = false)
        }
    }
}

@Composable
fun OfflineScreen(viewModel: OfflineViewModel = viewModel()) {
    val uiState by viewModel.uiState.collectAsState()

    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("Offline-First Demo", style = MaterialTheme.typography.headlineMedium)
        Text("Local data: ${uiState.hasLocalData}")
        Text("Syncing: ${uiState.isSyncing}")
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
                OfflineScreen()
            }
        }
    }
}
