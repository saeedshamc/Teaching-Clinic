package com.example.template

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.navigation.NavHostController
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.rememberNavController
import androidx.navigation.toRoute
import kotlinx.serialization.Serializable

@Serializable
object Home

@Serializable
data class Profile(val userId: Int)

@Serializable
data class Settings(val section: String = "general")

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                val navController = rememberNavController()
                NavHost(navController = navController, startDestination = Home) {
                    composable<Home> { HomeScreen(navController) }
                    composable<Profile> { backStackEntry ->
                        val profile = backStackEntry.toRoute<Profile>()
                        ProfileScreen(navController, profile.userId)
                    }
                    composable<Settings> { SettingsScreen(navController) }
                }
            }
        }
    }
}

@Composable
fun HomeScreen(navController: NavHostController) {
    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("Home", style = MaterialTheme.typography.headlineMedium)
        Button(onClick = { navController.navigate(Profile(userId = 42)) }, modifier = Modifier.padding(top = 16.dp)) {
            Text("Go to Profile 42")
        }
        Button(onClick = { navController.navigate(Settings(section = "notifications")) }) {
            Text("Go to Settings")
        }
    }
}

@Composable
fun ProfileScreen(navController: NavHostController, userId: Int) {
    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("Profile $userId", style = MaterialTheme.typography.headlineMedium)
        Button(onClick = { navController.popBackStack() }, modifier = Modifier.padding(top = 16.dp)) {
            Text("Back")
        }
    }
}

@Composable
fun SettingsScreen(navController: NavHostController) {
    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("Settings", style = MaterialTheme.typography.headlineMedium)
        Button(onClick = { navController.popBackStack() }, modifier = Modifier.padding(top = 16.dp)) {
            Text("Back")
        }
    }
}
