# راه‌حل تمرین‌های جلسهٔ ۱۶۶

## آسان
```kotlin
val executor = Executors.newSingleThreadExecutor()
val handler = Handler(Looper.getMainLooper())
binding.startButton.setOnClickListener {
    executor.execute {
        for (i in 1..100) { Thread.sleep(20); handler.post { binding.progress.progress = i } }
        handler.post { binding.statusText.text = "Done!" }
    }
}
```

## متوسط
```kotlin
private fun startWork() {
    lifecycleScope.launch {
        val result = withContext(Dispatchers.IO) { doHeavyWork() }
        binding.statusText.text = result
    }
}
```
ActivityResult:
```kotlin
private val launcher = registerForActivityResult(
    ActivityResultContracts.StartActivityForResult()
) { result -> /* handle */ }
launcher.launch(intent)
```

## سخت
لیست مرجع: AsyncTask→coroutines، startActivityForResult→ActivityResultContracts، getSystemService cast→typed، PreferenceManager→DataStore، AsyncTaskSerialExecutor→coroutines، onBackPressed override→OnBackPressedDispatcher، getColor→ContextCompat.getColor، org.apache.http→OkHttp، `MODE_WORLD_READABLE`→FileProvider.
