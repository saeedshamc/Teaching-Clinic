// Data class
data class User(val id: Int, val name: String, val email: String)

// Enum
enum class HttpStatus(val code: Int, val description: String) {
    OK(200, "OK"),
    CREATED(201, "Created"),
    NOT_FOUND(404, "Not Found"),
    SERVER_ERROR(500, "Server Error");

    fun isSuccess() = code in 200..299
}

// Sealed class
sealed class ApiResult<out T> {
    data class Success<T>(val data: T) : ApiResult<T>()
    data class Error(val message: String) : ApiResult<Nothing>()
    object Loading : ApiResult<Nothing>()
}

// Sealed interface
sealed interface UiState<out T> {
    object Loading : UiState<Nothing>
    data class Success<T>(val data: T) : UiState<T>
    data class Error(val message: String) : UiState<Nothing>
}

fun handleApi(result: ApiResult<String>) {
    when (result) {
        is ApiResult.Success -> println("Data: ${result.data}")
        is ApiResult.Error -> println("Error: ${result.message}")
        ApiResult.Loading -> println("Loading...")
    }
}

fun handleUi(state: UiState<List<String>>) {
    when (state) {
        is UiState.Success -> println("Items: ${state.data.size}")
        is UiState.Error -> println("Error: ${state.message}")
        UiState.Loading -> println("Loading UI...")
    }
}

fun main() {
    // data class
    val u1 = User(1, "Saeed", "s@x.com")
    val u2 = User(1, "Saeed", "s@x.com")
    val u3 = u1.copy(email = "new@x.com")
    val (id, name, email) = u1
    println("u1 == u2: ${u1 == u2}")
    println("u1: $u1")
    println("copy: $u3")
    println("destructured: $id $name $email")

    // enum
    println("Status: ${HttpStatus.OK.code} ${HttpStatus.OK.isSuccess()}")
    when (HttpStatus.NOT_FOUND) {
        HttpStatus.OK -> println("OK")
        HttpStatus.CREATED -> println("Created")
        HttpStatus.NOT_FOUND -> println("Not found")
        HttpStatus.SERVER_ERROR -> println("Server error")
    }

    // sealed
    handleApi(ApiResult.Success("Hello"))
    handleApi(ApiResult.Error("Failed"))
    handleApi(ApiResult.Loading)

    handleUi(UiState.Success(listOf("a", "b", "c")))
    handleUi(UiState.Error("Network error"))
    handleUi(UiState.Loading)
}
