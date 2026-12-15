package com.example.template

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import kotlinx.serialization.SerialName
import kotlinx.serialization.Serializable
import kotlinx.serialization.json.Json
import kotlinx.serialization.json.JsonNames
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.jsonPrimitive

// Basic model
@Serializable
data class User(
    val id: Int,
    val name: String,
    val email: String? = null,
    val age: Int = 0
)

// Custom names
@Serializable
data class Product(
    @SerialName("product_id")
    val id: Int,
    @SerialName("product_name")
    val name: String,
    @JsonNames("price", "cost")
    val price: Double
)

// Nested model
@Serializable
data class Address(
    val street: String,
    val city: String,
    val country: String
)

@Serializable
data class Patient(
    val id: Int,
    val name: String,
    val address: Address,
    val tags: List<String> = emptyList()
)

// Sealed class for polymorphism
@Serializable
sealed class ApiResponse {
    @Serializable
    @SerialName("success")
    data class Success(val data: String) : ApiResponse()

    @Serializable
    @SerialName("error")
    data class Error(val message: String) : ApiResponse()
}

object JsonConfig {
    val json = Json {
        ignoreUnknownKeys = true
        prettyPrint = true
        encodeDefaults = true
        isLenient = true
    }
}

fun demonstrateSerialization() {
    // Encode
    val user = User(id = 1, name = "Ali", email = "ali@example.com", age = 30)
    val userJson = JsonConfig.json.encodeToString(User.serializer(), user)
    println("Encoded: $userJson")

    // Decode
    val decoded = JsonConfig.json.decodeFromString<User>(userJson)
    println("Decoded: $decoded")

    // Custom names
    val productJson = """{"product_id": 1, "product_name": "Phone", "cost": 999.99}"""
    val product = JsonConfig.json.decodeFromString<Product>(productJson)
    println("Product: $product")

    // Nested
    val patientJson = """
        {
            "id": 1,
            "name": "Patient",
            "address": {"street": "Main St", "city": "Tehran", "country": "Iran"},
            "tags": ["vip", "new"]
        }
    """.trimIndent()
    val patient = JsonConfig.json.decodeFromString<Patient>(patientJson)
    println("Patient: ${patient.name} from ${patient.address.city}")

    // Sealed class
    val successJson = """{"type": "success", "data": "OK"}"""
    val errorJson = """{"type": "error", "message": "Failed"}"""
    val success = JsonConfig.json.decodeFromString<ApiResponse>(successJson)
    val error = JsonConfig.json.decodeFromString<ApiResponse>(errorJson)
    println("Responses: $success, $error")
}

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
                    Text("Serialization Demo", style = MaterialTheme.typography.headlineMedium)
                    Text("See logcat for serialization examples")
                }
            }
        }
        demonstrateSerialization()
    }
}
