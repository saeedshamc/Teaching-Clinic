package com.example.legacy

import android.os.Bundle
import android.os.Handler
import android.os.Looper
import androidx.appcompat.app.AppCompatActivity
import androidx.lifecycle.lifecycleScope
import com.example.legacy.databinding.ActivityMainBinding
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext

class MainActivity : AppCompatActivity() {

    private lateinit var binding: ActivityMainBinding
    private val handler = Handler(Looper.getMainLooper())

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityMainBinding.inflate(layoutInflater)
        setContentView(binding.root)

        binding.startButton.setOnClickListener {
            startModernWork()
        }
    }

    // MODERN: coroutines + lifecycleScope — auto-cancelled on destroy
    private fun startModernWork() {
        lifecycleScope.launch {
            binding.statusText.text = "Working..."
            for (i in 1..100) {
                delayKotlin(i)
                binding.progress.progress = i
            }
            binding.statusText.text = "Done!"
        }
    }

    private suspend fun delayKotlin(i: Int) {
        kotlinx.coroutines.delay(20)
        withContext(Dispatchers.Default) {
            // simulate work
        }
    }

    // LEGACY (deprecated): AsyncTask — do NOT use in new code
    // AsyncTask was deprecated in API 30 because it is not lifecycle-aware,
    // leaks activities, and has no structured cancellation.
    // The modern replacements are:
    //   - coroutines (kotlinx.coroutines) for most work
    //   - WorkManager for deferrable/background work
    //   - Handler/Executor only for simple UI-thread posts

    override fun onDestroy() {
        super.onDestroy()
        handler.removeCallbacksAndMessages(null)
    }
}
