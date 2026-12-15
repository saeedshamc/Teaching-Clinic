interface Repository<T, ID> {
    fun find(id: ID): T?
    fun save(item: T)
    fun delete(id: ID): Boolean
    fun findAll(): List<T>
}

class InMemoryRepository<T, ID>(private val idSelector: (T) -> ID) : Repository<T, ID> {
    private val store = mutableMapOf<ID, T>()

    override fun find(id: ID): T? = store[id]
    override fun save(item: T) { store[idSelector(item)] = item }
    override fun delete(id: ID) = store.remove(id) != null
    override fun findAll() = store.values.toList()
}

fun <T, ID> List<T>.toRepository(idSelector: (T) -> ID): Repository<T, ID> {
    val repo = InMemoryRepository(idSelector)
    forEach { repo.save(it) }
    return repo
}

data class User(val id: Int, val name: String)
data class Product(val sku: String, val name: String, val price: Double)

fun main() {
    val users = listOf(User(1, "Saeed"), User(2, "Ali"), User(3, "Sara"))
    val userRepo = users.toRepository { it.id }

    println("User 2: ${userRepo.find(2)}")
    println("All users: ${userRepo.findAll()}")
    userRepo.save(User(4, "Reza"))
    println("After save: ${userRepo.findAll().size}")
    userRepo.delete(1)
    println("After delete: ${userRepo.findAll().size}")

    val products = listOf(
        Product("P001", "Laptop", 1000.0),
        Product("P002", "Phone", 500.0)
    )
    val productRepo = products.toRepository { it.sku }
    println("Product P001: ${productRepo.find("P001")}")
    println("All products: ${productRepo.findAll()}")
}
