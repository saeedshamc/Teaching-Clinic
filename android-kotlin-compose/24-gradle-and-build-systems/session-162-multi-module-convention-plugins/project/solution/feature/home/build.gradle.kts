plugins {
    id("android-library-convention")
}
android { namespace = "com.example.feature.home" }
dependencies {
    implementation(project(":core:common"))
}
