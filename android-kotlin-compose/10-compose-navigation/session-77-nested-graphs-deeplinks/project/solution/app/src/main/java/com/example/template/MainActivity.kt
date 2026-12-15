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
import androidx.navigation.compose.navigation
import androidx.navigation.compose.rememberNavController
import androidx.navigation.navDeepLink
import androidx.navigation.toRoute
import kotlinx.serialization.Serializable

@Serializable
object Home

@Serializable
data class Profile(val userId: Int)

@Serializable
object Login

@Serializable
object Register

@Serializable
object Settings

@Serializable
object About

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                val navController = rememberNavController()
                NavHost(navController = navController, startDestination = Home) {
                    composable<Home> { HomeScreen(navController) }
                    composable<Profile>(
                        deepLinks = listOf(
                            navDeepLink { uriPattern = "myapp://profile/{userId}" }
                        )
                    ) { backStackEntry ->
                        val profile = backStackEntry.toRoute<Profile>()
                        ProfileScreen(navController, profile.userId)
                    }

                    // Nested graph for auth
                    navigation<AuthGraph>(startDestination = Login) {
                        composable<Login> { LoginScreen(navController) }
                        composable<Register> { RegisterScreen(navController) }
                    }

                    // Nested graph for settings
                    navigation<SettingsGraph>(startDestination = Settings) {
                        composable<Settings> { SettingsScreen(navController) }
                        composable<About> { AboutScreen(navController) }
                    }
                }
            }
        }
    }
}

@Serializable
object AuthGraph

@Serializable
object SettingsGraph

@Composable
fun HomeScreen(navController: NavHostController) {
    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("Home", style = MaterialTheme.typography.headlineMedium)
        Button(onClick = { navController.navigate(Profile(userId = 1)) }, modifier = Modifier.padding(top = 16.dp)) {
            Text("Profile")
        }
        Button(onClick = { navController.navigate(Login) }) {
            Text("Login")
        }
        Button(onClick = { navController.navigate(Settings) }) {
            Text("Settings")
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
fun LoginScreen(navController: NavHostController) {
    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("Login", style = MaterialTheme.typography.headlineMedium)
        Button(onClick = { navController.navigate(Register) }, modifier = Modifier.padding(top = 16.dp)) {
            Text("Register")
        }
        Button(onClick = { navController.popBackStack() }) {
            Text("Back")
        }
    }
}

@Composable
fun RegisterScreen(navController: NavHostController) {
    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("Register", style = MaterialTheme.typography.headlineMedium)
        Button(onClick = { navController.popBackStack() }, modifier = Modifier.padding(top = 16.dp)) {
            Text("Back")
        }
    }
}

@Composable
fun SettingsScreen(navController: NavHostController) {
    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("Settings", style = MaterialTheme.typography.headlineMedium)
        Button(onClick = { navController.navigate(About) }, modifier = Modifier.padding(top = 16.dp)) {
            Text("About")
        }
        Button(onClick = { navController.popBackStack() }) {
            Text("Back")
        }
    }
}

@Composable
fun AboutScreen(navController: NavHostController) {
    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("About", style = MaterialTheme.typography.headlineMedium)
        Button(onClick = { navController.popBackStack() }, modifier = Modifier.padding(top = 16.dp)) {
            Text("Back")
        }
    }
}
