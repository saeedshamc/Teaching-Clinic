// Demonstrates Gradle Kotlin DSL features:
//  - type-safe accessors (libs.plugins.*, libs.androidx.*)
//  - providers for lazy evaluation
//  - custom tasks
//  - extra properties

plugins {
    alias(libs.plugins.android.application)
    alias(libs.plugins.kotlin.android)
    alias(libs.plugins.kotlin.compose)
}

// Extra property for custom config
val appName = "TemplateApp"

android {
    namespace = "com.example.template"
    compileSdk = 35

    defaultConfig {
        applicationId = "com.example.template"
        minSdk = 24
        targetSdk = 35
        versionCode = 1
        versionName = "1.0"
    }

    buildTypes {
        release {
            isMinifyEnabled = false
        }
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions {
        jvmTarget = "17"
    }
    buildFeatures {
        compose = true
    }
}

// Custom task: print app info
tasks.register("printAppInfo") {
    doLast {
        println("App: $appName")
        println("Namespace: com.example.template")
        println("Compile SDK: 35")
    }
}

// Task that runs before assemble
tasks.named("preBuild") {
    doFirst {
        println("Building $appName...")
    }
}

dependencies {
    implementation(libs.androidx.core.ktx)
    implementation(libs.androidx.activity.compose)
    implementation(platform(libs.androidx.compose.bom))
    implementation(libs.androidx.compose.ui)
    implementation(libs.androidx.compose.ui.graphics)
    implementation(libs.androidx.compose.ui.tooling.preview)
    implementation(libs.androidx.compose.material3)
    debugImplementation(libs.androidx.compose.ui.tooling)
}
