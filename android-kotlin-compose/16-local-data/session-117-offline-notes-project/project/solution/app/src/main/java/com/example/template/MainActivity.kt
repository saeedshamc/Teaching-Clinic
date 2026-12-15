package com.example.template

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.Button
import androidx.compose.material3.Card
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import androidx.lifecycle.viewmodel.compose.viewModel
import androidx.lifecycle.viewmodel.initializer
import androidx.lifecycle.viewmodel.viewModelFactory
import androidx.room.Dao
import androidx.room.Database
import androidx.room.Entity
import androidx.room.Insert
import androidx.room.OnConflictStrategy
import androidx.room.PrimaryKey
import androidx.room.Query
import androidx.room.Room
import androidx.room.RoomDatabase
import androidx.room.Update
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch

// ===== Entity =====
@Entity(tableName = "notes")
data class NoteEntity(
    @PrimaryKey(autoGenerate = true)
    val id: Int = 0,
    val title: String,
    val content: String,
    val isFavorite: Boolean = false,
    val createdAt: Long = System.currentTimeMillis(),
    val updatedAt: Long = System.currentTimeMillis()
)

// ===== DAO =====
@Dao
interface NoteDao {
    @Query("SELECT * FROM notes ORDER BY updatedAt DESC")
    fun getAllNotes(): Flow<List<NoteEntity>>

    @Query("SELECT * FROM notes WHERE isFavorite = 1 ORDER BY updatedAt DESC")
    fun getFavoriteNotes(): Flow<List<NoteEntity>>

    @Query("SELECT * FROM notes WHERE title LIKE '%' || :query || '%' OR content LIKE '%' || :query || '%'")
    fun searchNotes(query: String): Flow<List<NoteEntity>>

    @Query("SELECT * FROM notes WHERE id = :id")
    suspend fun getNoteById(id: Int): NoteEntity?

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertNote(note: NoteEntity)

    @Update
    suspend fun updateNote(note: NoteEntity)

    @Query("DELETE FROM notes WHERE id = :id")
    suspend fun deleteNote(id: Int)

    @Query("UPDATE notes SET isFavorite = :isFavorite WHERE id = :id")
    suspend fun updateFavorite(id: Int, isFavorite: Boolean)
}

// ===== Database =====
@Database(entities = [NoteEntity::class], version = 1, exportSchema = false)
abstract class NotesDatabase : RoomDatabase() {
    abstract fun noteDao(): NoteDao

    companion object {
        @Volatile
        private var INSTANCE: NotesDatabase? = null

        fun getDatabase(context: android.content.Context): NotesDatabase {
            return INSTANCE ?: synchronized(this) {
                INSTANCE ?: Room.databaseBuilder(
                    context.applicationContext,
                    NotesDatabase::class.java,
                    "notes.db"
                ).build().also { INSTANCE = it }
            }
        }
    }
}

// ===== Repository =====
class NoteRepository(private val dao: NoteDao) {
    val allNotes: Flow<List<NoteEntity>> = dao.getAllNotes()
    val favoriteNotes: Flow<List<NoteEntity>> = dao.getFavoriteNotes()

    fun searchNotes(query: String): Flow<List<NoteEntity>> = dao.searchNotes(query)

    suspend fun addNote(title: String, content: String) {
        dao.insertNote(NoteEntity(title = title, content = content))
    }

    suspend fun updateNote(note: NoteEntity) {
        dao.updateNote(note.copy(updatedAt = System.currentTimeMillis()))
    }

    suspend fun deleteNote(id: Int) {
        dao.deleteNote(id)
    }

    suspend fun toggleFavorite(id: Int, isFavorite: Boolean) {
        dao.updateFavorite(id, isFavorite)
    }
}

// ===== UI State =====
data class NotesUiState(
    val notes: List<NoteEntity> = emptyList(),
    val searchQuery: String = "",
    val showFavoritesOnly: Boolean = false,
    val newTitle: String = "",
    val newContent: String = ""
)

// ===== ViewModel =====
class NotesViewModel(application: android.app.Application) : ViewModel() {
    private val repository = NoteRepository(NotesDatabase.getDatabase(application).noteDao())
    private val _uiState = MutableStateFlow(NotesUiState())
    val uiState: StateFlow<NotesUiState> = _uiState.asStateFlow()

    init {
        viewModelScope.launch {
            repository.allNotes.collect { notes ->
                _uiState.value = _uiState.value.copy(notes = notes)
            }
        }
    }

    fun updateNewTitle(title: String) {
        _uiState.value = _uiState.value.copy(newTitle = title)
    }

    fun updateNewContent(content: String) {
        _uiState.value = _uiState.value.copy(newContent = content)
    }

    fun updateSearchQuery(query: String) {
        _uiState.value = _uiState.value.copy(searchQuery = query)
        viewModelScope.launch {
            if (query.isBlank()) {
                repository.allNotes.collect { notes ->
                    _uiState.value = _uiState.value.copy(notes = notes)
                }
            } else {
                repository.searchNotes(query).collect { notes ->
                    _uiState.value = _uiState.value.copy(notes = notes)
                }
            }
        }
    }

    fun toggleFavoritesOnly() {
        val showFav = !_uiState.value.showFavoritesOnly
        _uiState.value = _uiState.value.copy(showFavoritesOnly = showFav)
        viewModelScope.launch {
            if (showFav) {
                repository.favoriteNotes.collect { notes ->
                    _uiState.value = _uiState.value.copy(notes = notes)
                }
            } else {
                repository.allNotes.collect { notes ->
                    _uiState.value = _uiState.value.copy(notes = notes)
                }
            }
        }
    }

    fun addNote() {
        val state = _uiState.value
        if (state.newTitle.isNotBlank() && state.newContent.isNotBlank()) {
            viewModelScope.launch {
                repository.addNote(state.newTitle, state.newContent)
                _uiState.value = _uiState.value.copy(newTitle = "", newContent = "")
            }
        }
    }

    fun deleteNote(id: Int) {
        viewModelScope.launch {
            repository.deleteNote(id)
        }
    }

    fun toggleFavorite(note: NoteEntity) {
        viewModelScope.launch {
            repository.toggleFavorite(note.id, !note.isFavorite)
        }
    }
}

// ===== UI =====
@Composable
fun NoteCard(
    note: NoteEntity,
    onDelete: () -> Unit,
    onToggleFavorite: () -> Unit
) {
    Card(modifier = Modifier.fillMaxWidth().padding(vertical = 4.dp)) {
        Column(modifier = Modifier.padding(16.dp)) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text(
                    note.title,
                    style = MaterialTheme.typography.titleMedium,
                    modifier = Modifier.weight(1f)
                )
                Text(if (note.isFavorite) "★" else "☆")
                Button(onClick = onToggleFavorite, modifier = Modifier.padding(start = 8.dp)) {
                    Text("Fav")
                }
                Button(onClick = onDelete, modifier = Modifier.padding(start = 8.dp)) {
                    Text("Del")
                }
            }
            Text(note.content, style = MaterialTheme.typography.bodyMedium)
            Text(
                "Updated: ${java.text.SimpleDateFormat("yyyy-MM-dd HH:mm", java.util.Locale.getDefault()).format(java.util.Date(note.updatedAt))}",
                style = MaterialTheme.typography.bodySmall
            )
        }
    }
}

@Composable
fun NotesScreen(viewModel: NotesViewModel) {
    val uiState by viewModel.uiState.collectAsState()

    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("Offline Notes", style = MaterialTheme.typography.headlineMedium)

        // Search
        OutlinedTextField(
            value = uiState.searchQuery,
            onValueChange = { viewModel.updateSearchQuery(it) },
            label = { Text("Search notes") },
            modifier = Modifier.fillMaxWidth().padding(vertical = 8.dp)
        )

        // New note
        OutlinedTextField(
            value = uiState.newTitle,
            onValueChange = { viewModel.updateNewTitle(it) },
            label = { Text("Title") },
            modifier = Modifier.fillMaxWidth().padding(vertical = 4.dp)
        )
        OutlinedTextField(
            value = uiState.newContent,
            onValueChange = { viewModel.updateNewContent(it) },
            label = { Text("Content") },
            modifier = Modifier.fillMaxWidth().padding(vertical = 4.dp)
        )
        Button(onClick = { viewModel.addNote() }, modifier = Modifier.padding(vertical = 8.dp)) {
            Text("Add Note")
        }

        // Filter
        Button(onClick = { viewModel.toggleFavoritesOnly() }) {
            Text(if (uiState.showFavoritesOnly) "Show All" else "Favorites Only")
        }

        // Notes list
        LazyColumn {
            items(uiState.notes) { note ->
                NoteCard(
                    note = note,
                    onDelete = { viewModel.deleteNote(note.id) },
                    onToggleFavorite = { viewModel.toggleFavorite(note) }
                )
            }
        }
    }
}

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                NotesScreen(
                    viewModel = viewModel(factory = viewModelFactory {
                        initializer { NotesViewModel(application) }
                    })
                )
            }
        }
    }
}
