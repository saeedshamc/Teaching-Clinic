package com.example.template

import com.example.template.BuildConfig

// Secrets must never be hardcoded in source.
// Use local.properties / gradle properties → BuildConfig fields.
object ApiConfig {

    // Values injected at build time from local.properties:
    //   API_KEY=xxx in local.properties (gitignored)
    //   buildConfigField("String", "API_KEY", "\"$apiKey\"") in build.gradle.kts
    val API_KEY: String = BuildConfig.API_KEY
    val API_BASE_URL: String = BuildConfig.API_BASE_URL

    // Never do this:
    // val API_KEY = "sk-abc123..."  // committed to git = leaked
}
