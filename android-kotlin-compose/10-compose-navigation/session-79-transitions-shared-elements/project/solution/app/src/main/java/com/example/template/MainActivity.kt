package com.example.template

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.animation.AnimatedContent
import androidx.compose.animation.ExperimentalSharedTransitionApi
import androidx.compose.animation.SharedTransitionLayout
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.slideInVertically
import androidx.compose.animation.slideOutVertically
import androidx.compose.animation.togetherWith
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp
import androidx.navigation.NavHostController
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.rememberNavController
import androidx.navigation.toRoute
import kotlinx.serialization.Serializable

@Serializable
object ListScreen

@Serializable
data class DetailScreen(val itemId: Int)

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                val navController = rememberNavController()
                NavHost(navController = navController, startDestination = ListScreen) {
                    composable<ListScreen> { ListScreen(navController) }
                    composable<DetailScreen> { backStackEntry ->
                        val detail = backStackEntry.toRoute<DetailScreen>()
                        DetailScreen(navController, detail.itemId)
                    }
                }
            }
        }
    }
}

private val items = listOf("Item 1", "Item 2", "Item 3", "Item 4", "Item 5")

@OptIn(ExperimentalSharedTransitionApi::class)
@Composable
fun ListScreen(navController: NavHostController) {
    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("Items", style = MaterialTheme.typography.headlineMedium)
        items.forEachIndexed { index, item ->
            Surface(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(vertical = 4.dp)
                    .clip(RoundedCornerShape(8.dp))
                    .clickable { navController.navigate(DetailScreen(index)) },
                color = MaterialTheme.colorScheme.surfaceVariant
            ) {
                Row(
                    modifier = Modifier.padding(16.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Surface(
                        modifier = Modifier.size(48.dp).clip(RoundedCornerShape(8.dp)),
                        color = MaterialTheme.colorScheme.primary
                    ) { }
                    Text(item, modifier = Modifier.padding(start = 12.dp))
                }
            }
        }
    }
}

@OptIn(ExperimentalSharedTransitionApi::class)
@Composable
fun DetailScreen(navController: NavHostController, itemId: Int) {
    var expanded by remember { mutableStateOf(false) }

    // AnimatedContent transition
    AnimatedContent(
        targetState = expanded,
        transitionSpec = {
            if (targetState) {
                slideInVertically { it } togetherWith fadeOut()
            } else {
                slideInVertically { -it } togetherWith fadeOut()
            }
        },
        label = "detail"
    ) { isExpanded ->
        Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
            Text("Detail ${itemId + 1}", style = MaterialTheme.typography.headlineMedium)
            Surface(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(top = 16.dp)
                    .clip(RoundedCornerShape(8.dp))
                    .clickable { expanded = !expanded },
                color = MaterialTheme.colorScheme.surfaceVariant
            ) {
                Text(
                    if (isExpanded) "Tap to collapse" else "Tap to expand",
                    modifier = Modifier.padding(16.dp)
                )
            }
        }
    }
}
