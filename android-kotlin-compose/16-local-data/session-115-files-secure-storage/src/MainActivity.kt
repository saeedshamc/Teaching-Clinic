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
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import java.io.File
import java.io.IOException

// File manager for app files
class AppFileManager(private val context: android.content.Context) {
    private val filesDir = context.filesDir
    private val cacheDir = context.cacheDir

    fun saveTextFile(fileName: String, content: String): Boolean {
        return try {
            val file = File(filesDir, fileName)
            file.writeText(content)
            true
        } catch (e: IOException) {
            false
        }
    }

    fun readTextFile(fileName: String): String? {
        return try {
            val file = File(filesDir, fileName)
            if (file.exists()) file.readText() else null
        } catch (e: IOException) {
            null
        }
    }

    fun deleteFile(fileName: String): Boolean {
        val file = File(filesDir, fileName)
        return file.exists() && file.delete()
    }

    fun listFiles(): Array<String> {
        return filesDir.list() ?: emptyArray()
    }

    fun getFileSize(fileName: String): Long {
        return File(filesDir, fileName).length()
    }

    // Cache file
    fun saveCacheFile(fileName: String, content: String): Boolean {
        return try {
            val file = File(cacheDir, fileName)
            file.writeText(content)
            true
        } catch (e: IOException) {
            false
        }
    }

    fun clearCache() {
        cacheDir.listFiles()?.forEach { it.delete() }
    }
}

// Secure storage note: use EncryptedSharedPreferences (deprecated) or Tink/DataStore
// For sensitive data, prefer:
// - Android Keystore for keys
// - Tink for encryption
// - DataStore with encrypted serializer

class MainActivity : ComponentActivity() {
    private lateinit var fileManager: AppFileManager

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        fileManager = AppFileManager(this)

        // Demo file operations
        fileManager.saveTextFile("notes.txt", "Patient notes: BP 120/80")
        val content = fileManager.readTextFile("notes.txt")
        println("File content: $content")

        setContent {
            MaterialTheme {
                Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
                    Text("File & Storage Demo", style = MaterialTheme.typography.headlineMedium)
                    Text("Files: ${fileManager.listFiles().joinToString()}")
                    Text("Content: ${content ?: "none"}")
                }
            }
        }
    }
}
