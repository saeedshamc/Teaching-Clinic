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
import io.ktor.client.HttpClient
import io.ktor.client.call.body
import io.ktor.client.engine.android.Android
import io.ktor.client.plugins.contentnegotiation.ContentNegotiation
import io.ktor.client.request.get
import io.ktor.client.request.header
import io.ktor.client.request.parameter
import io.ktor.client.request.post
import io.ktor.client.request.setBody
import io.ktor.client.statement.bodyAsText
import io.ktor.http.ContentType
import io.ktor.http.HttpHeaders
import io.ktor.http.contentType
import io.ktor.serialization.kotlinx.json.json
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch
import kotlinx.serialization.Serializable
import kotlinx.serialization.json.Json

@Serializable
data class Post(
    val userId: Int,
    val id: Int,
    val title: String,
    val body: String
)

object KtorClient {
    val client = HttpClient(Android) {
        install(ContentNegotiation) {
            json(Json {
                ignoreUnknownKeys = true
                prettyPrint = true
            })
        }
    }
}

class KtorApiService {
    suspend fun getPosts(): List<Post> {
        return KtorClient.client.get("https://jsonplaceholder.typicode.com/posts") {
            header(HttpHeaders.Accept, "application/json")
        }.body()
    }

    suspend fun getPost(id: Int): Post {
        return KtorClient.client.get("https://jsonplaceholder.typicode.com/posts/$id") {
            header(HttpHeaders.Accept, "application/json")
        }.body()
    }

    suspend fun createPost(post: Post): Post {
        return KtorClient.client.post("https://jsonplaceholder.typicode.com/posts") {
            contentType(ContentType.Application.Json)
            setBody(post)
        }.body()
    }
}

data class KtorUiState(
    val posts: List<Post> = emptyList(),
    val isLoading: Boolean = false,
    val error: String? = null
)

class KtorViewModel : ViewModel() {
    private val apiService = KtorApiService()
    private val _uiState = MutableStateFlow(KtorUiState())
    val uiState: StateFlow<KtorUiState> = _uiState.asStateFlow()

    init {
        loadPosts()
    }

    fun loadPosts() {
        viewModelScope.launch {
            _uiState.value = KtorUiState(isLoading = true)
            try {
                val posts = apiService.getPosts()
                _uiState.value = KtorUiState(posts = posts.take(10))
            } catch (e: Exception) {
                _uiState.value = KtorUiState(error = e.message)
            }
        }
    }
}

@Composable
fun KtorScreen(viewModel: KtorViewModel = viewModel()) {
    val uiState by viewModel.uiState.collectAsState()

    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("Ktor Demo", style = MaterialTheme.typography.headlineMedium)
        Text("Loading: ${uiState.isLoading}")
        uiState.error?.let { Text("Error: $it") }
        uiState.posts.forEach { post ->
            Text("${post.id}: ${post.title}", modifier = Modifier.padding(vertical = 4.dp))
        }
    }
}

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                KtorScreen()
            }
        }
    }
}
