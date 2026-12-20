plugins { id("android-library-convention") }
android { namespace = "com.example.core.data" }
dependencies {
    implementation(project(":core:common"))
    implementation("org.jetbrains.kotlinx:kotlinx-coroutines-core:1.9.0")
}
