plugins {
    id("android-library-convention")
}
android { namespace = "com.example.core.common" }
dependencies {
    implementation("org.jetbrains.kotlinx:kotlinx-coroutines-core:1.9.0")
}
