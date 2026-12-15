package com.example.template

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.animation.AnimatedContent
import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.ExperimentalAnimationApi
import androidx.compose.animation.expandVertically
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.shrinkVertically
import androidx.compose.animation.slideInHorizontally
import androidx.compose.animation.slideOutHorizontally
import androidx.compose.animation.togetherWith
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                AnimatedVisibilityDemo()
            }
        }
    }
}

@OptIn(ExperimentalAnimationApi::class)
@Composable
fun AnimatedVisibilityDemo() {
    var visible by remember { mutableStateOf(false) }
    var page by remember { mutableIntStateOf(0) }

    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        Text("Animated Visibility Demo", style = MaterialTheme.typography.headlineMedium)

        Button(onClick = { visible = !visible }, modifier = Modifier.padding(top = 16.dp)) {
            Text(if (visible) "Hide" else "Show")
        }

        AnimatedVisibility(
            visible = visible,
            enter = fadeIn() + expandVertically() + slideInHorizontally { it / 2 },
            exit = fadeOut() + shrinkVertically() + slideOutHorizontally { -it / 2 }
        ) {
            Surface(
                modifier = Modifier.fillMaxWidth().padding(top = 16.dp),
                color = MaterialTheme.colorScheme.primaryContainer
            ) {
                Text(
                    "This content animates in and out!",
                    modifier = Modifier.padding(16.dp)
                )
            }
        }

        // AnimatedContent for page switching
        AnimatedContent(
            targetState = page,
            transitionSpec = {
                if (targetState > initialState) {
                    slideInHorizontally { it } togetherWith slideOutHorizontally { -it }
                } else {
                    slideInHorizontally { -it } togetherWith slideOutHorizontally { it }
                }
            },
            label = "page"
        ) { currentPage ->
            Surface(
                modifier = Modifier.fillMaxWidth().padding(top = 32.dp),
                color = MaterialTheme.colorScheme.secondaryContainer
            ) {
                Text(
                    "Page $currentPage",
                    modifier = Modifier.padding(16.dp),
                    style = MaterialTheme.typography.headlineSmall
                )
            }
        }

        Button(onClick = { page = (page + 1) % 3 }, modifier = Modifier.padding(top = 16.dp)) {
            Text("Next Page")
        }
        Button(onClick = { page = (page - 1 + 3) % 3 }) {
            Text("Previous Page")
        }
    }
}
