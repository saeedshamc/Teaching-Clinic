package com.example.template

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.ListItem
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.NavigationBar
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.NavigationRail
import androidx.compose.material3.NavigationRailItem
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.material3.VerticalDivider
import androidx.compose.material3.windowsizeclass.ExperimentalMaterial3WindowSizeClassApi
import androidx.compose.material3.windowsizeclass.WindowSizeClass
import androidx.compose.material3.windowsizeclass.WindowWidthSizeClass
import androidx.compose.material3.windowsizeclass.calculateWindowSizeClass
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp

// Adaptive clinic app: navigation adapts to window size class,
// content uses canonical list-detail on larger screens.
data class Appointment(val id: Int, val patient: String, val time: String)

val appointments = listOf(
    Appointment(1, "Sara Ahmadi", "09:00"),
    Appointment(2, "Ali Rezaei", "10:30"),
    Appointment(3, "Maryam Karimi", "12:00"),
    Appointment(4, "Reza Mohammadi", "14:30")
)

@OptIn(ExperimentalMaterial3WindowSizeClassApi::class)
@Composable
fun AdaptiveClinicApp(windowSizeClass: WindowSizeClass) {
    var tab by rememberSaveable { mutableIntStateOf(0) }
    var selected by rememberSaveable { mutableStateOf<Appointment?>(null) }
    val isCompact = windowSizeClass.widthSizeClass == WindowWidthSizeClass.Compact

    Scaffold(
        bottomBar = {
            if (isCompact) {
                NavigationBar {
                    listOf("Appointments", "Patients", "Settings").forEachIndexed { i, label ->
                        NavigationBarItem(
                            selected = tab == i,
                            onClick = { tab = i },
                            icon = { Text(label.take(1)) },
                            label = { Text(label) }
                        )
                    }
                }
            }
        }
    ) { padding ->
        Row(modifier = Modifier.fillMaxSize().padding(padding)) {
            if (!isCompact) {
                NavigationRail {
                    listOf("Appointments", "Patients", "Settings").forEachIndexed { i, label ->
                        NavigationRailItem(
                            selected = tab == i,
                            onClick = { tab = i },
                            icon = { Text(label.take(1)) },
                            label = { Text(label) }
                        )
                    }
                }
            }

            when (tab) {
                0 -> AppointmentContent(isCompact, selected, { selected = it }, { selected = null })
                1 -> Box(Modifier.weight(1f), contentAlignment = Alignment.Center) {
                    Text("Patients tab", style = MaterialTheme.typography.headlineSmall)
                }
                else -> Box(Modifier.weight(1f), contentAlignment = Alignment.Center) {
                    Text("Settings tab", style = MaterialTheme.typography.headlineSmall)
                }
            }
        }
    }
}

@Composable
fun AppointmentContent(
    isCompact: Boolean,
    selected: Appointment?,
    onSelect: (Appointment) -> Unit,
    onBack: () -> Unit
) {
    if (isCompact) {
        Column(Modifier.fillMaxSize()) {
            if (selected == null) {
                AppointmentList(appointments, onSelect, Modifier.weight(1f))
            } else {
                AppointmentDetail(selected, onBack, Modifier.weight(1f))
            }
        }
    } else {
        Row(Modifier.fillMaxSize()) {
            AppointmentList(appointments, onSelect, Modifier.weight(1f).fillMaxHeight())
            VerticalDivider(Modifier.fillMaxHeight().padding(vertical = 16.dp))
            Box(Modifier.weight(2f).fillMaxHeight()) {
                if (selected != null) {
                    AppointmentDetail(selected, null, Modifier.fillMaxSize())
                } else {
                    Box(Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
                        Text("Select an appointment")
                    }
                }
            }
        }
    }
}

@Composable
fun AppointmentList(
    items: List<Appointment>,
    onSelect: (Appointment) -> Unit,
    modifier: Modifier
) {
    LazyColumn(modifier = modifier) {
        items(items) { a ->
            ListItem(
                headlineContent = { Text(a.patient) },
                supportingContent = { Text("${a.time} — ID ${a.id}") },
                modifier = Modifier
                    .fillMaxWidth()
                    .clickable { onSelect(a) }
            )
        }
    }
}

@Composable
fun AppointmentDetail(
    a: Appointment,
    onBack: (() -> Unit)?,
    modifier: Modifier
) {
    Column(modifier = modifier.padding(16.dp)) {
        if (onBack != null) {
            Text("← Back", modifier = Modifier
                .padding(bottom = 8.dp)
                .clickable { onBack() })
        }
        Text(a.patient, style = MaterialTheme.typography.headlineMedium)
        Text("Time: ${a.time}")
        Text("ID: ${a.id}")
    }
}

class MainActivity : ComponentActivity() {
    @OptIn(ExperimentalMaterial3WindowSizeClassApi::class)
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                AdaptiveClinicApp(calculateWindowSizeClass(this))
            }
        }
    }
}
