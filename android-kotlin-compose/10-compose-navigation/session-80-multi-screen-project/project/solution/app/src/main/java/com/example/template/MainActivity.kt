package com.example.template

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Home
import androidx.compose.material.icons.filled.List
import androidx.compose.material.icons.filled.Person
import androidx.compose.material3.Card
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.NavigationBar
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.navigation.NavDestination.Companion.hasRoute
import androidx.navigation.NavGraph.Companion.findStartDestination
import androidx.navigation.NavHostController
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.currentBackStackEntryAsState
import androidx.navigation.compose.rememberNavController
import androidx.navigation.toRoute
import kotlinx.serialization.Serializable

@Serializable
object Home

@Serializable
object Patients

data class Patient(val id: Int, val name: String, val age: Int)

@Serializable
data class PatientDetail(val patientId: Int)

@Serializable
object Profile

val samplePatients = listOf(
    Patient(1, "علی محمدی", 35),
    Patient(2, "مریم رضایی", 28),
    Patient(3, "حسین کریمی", 42),
    Patient(4, "سارا احمدی", 31),
    Patient(5, "رضا حسینی", 50)
)

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                ClinicApp()
            }
        }
    }
}

@Composable
fun ClinicApp() {
    val navController = rememberNavController()
    val navBackStackEntry by navController.currentBackStackEntryAsState()
    val currentDestination = navBackStackEntry?.destination

    Scaffold(
        bottomBar = {
            NavigationBar {
                listOf(
                    Triple(Home, "خانه", Icons.Default.Home),
                    Triple(Patients, "بیماران", Icons.Default.List),
                    Triple(Profile, "پروفایل", Icons.Default.Person)
                ).forEach { (route, label, icon) ->
                    NavigationBarItem(
                        icon = { Icon(icon, contentDescription = label) },
                        label = { Text(label) },
                        selected = currentDestination?.hasRoute(route::class) == true,
                        onClick = {
                            navController.navigate(route) {
                                popUpTo(navController.graph.findStartDestination().id) {
                                    saveState = true
                                }
                                launchSingleTop = true
                                restoreState = true
                            }
                        }
                    )
                }
            }
        }
    ) { padding ->
        NavHost(
            navController = navController,
            startDestination = Home,
            modifier = Modifier.padding(padding)
        ) {
            composable<Home> { HomeScreen(navController) }
            composable<Patients> { PatientsScreen(navController) }
            composable<PatientDetail> { backStackEntry ->
                val detail = backStackEntry.toRoute<PatientDetail>()
                PatientDetailScreen(navController, detail.patientId)
            }
            composable<Profile> { ProfileScreen() }
        }
    }
}

@Composable
fun HomeScreen(navController: NavHostController) {
    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("کلینیک", style = MaterialTheme.typography.headlineMedium)
        Text("خوش آمدید", style = MaterialTheme.typography.bodyLarge)
        Card(
            modifier = Modifier
                .fillMaxWidth()
                .padding(top = 16.dp)
                .clickable { navController.navigate(Patients) }
        ) {
            Text("مشاهده بیماران", modifier = Modifier.padding(16.dp))
        }
    }
}

@Composable
fun PatientsScreen(navController: NavHostController) {
    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("بیماران", style = MaterialTheme.typography.headlineMedium)
        LazyColumn {
            items(samplePatients) { patient ->
                Card(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(vertical = 4.dp)
                        .clickable { navController.navigate(PatientDetail(patient.id)) }
                ) {
                    Row(
                        modifier = Modifier.padding(16.dp),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Column {
                            Text(patient.name, style = MaterialTheme.typography.titleMedium)
                            Text("${patient.age} سال", style = MaterialTheme.typography.bodySmall)
                        }
                    }
                }
            }
        }
    }
}

@Composable
fun PatientDetailScreen(navController: NavHostController, patientId: Int) {
    val patient = samplePatients.find { it.id == patientId }
    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("جزئیات بیمار", style = MaterialTheme.typography.headlineMedium)
        patient?.let {
            Text("نام: ${it.name}")
            Text("سن: ${it.age}")
        }
    }
}

@Composable
fun ProfileScreen() {
    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("پروفایل", style = MaterialTheme.typography.headlineMedium)
        Text("کاربر: مدیر کلینیک")
    }
}
