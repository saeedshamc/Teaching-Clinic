import java.io.File

fun main() {
    val book = AddressBook()
    val file = File("contacts.txt")

    // بارگذاری اولیه از فایل
    if (file.exists()) {
        file.readLines().forEach { line ->
            val parts = line.split("|")
            if (parts.size >= 2) {
                book.add(Contact(parts[0], parts[1], parts.getOrNull(2)))
            }
        }
        println("Loaded ${book.size()} contacts from file.")
    }

    while (true) {
        println("\n=== Address Book ===")
        println("1. Add | 2. Remove | 3. Find | 4. List | 5. Stats | 6. Save | 7. Exit")
        print("Choice: ")
        when (readLine()?.toIntOrNull()) {
            1 -> {
                print("Name: "); val name = readLine()?.trim() ?: ""
                print("Phone: "); val phone = readLine()?.trim() ?: ""
                print("Email (optional): "); val email = readLine()?.trim()?.takeIf { it.isNotBlank() }
                try {
                    book.add(Contact(name, phone, email))
                    println("Added: $name")
                } catch (e: IllegalArgumentException) {
                    println("Error: ${e.message}")
                }
            }
            2 -> {
                print("Name to remove: "); val name = readLine() ?: ""
                if (book.remove(name)) println("Removed: $name") else println("Not found")
            }
            3 -> {
                print("Search (name/phone/email): "); val query = readLine() ?: ""
                val found = book.findAll(query)
                if (found.isEmpty()) println("No results")
                else found.forEach { println("- ${it.name} | ${it.phone} | ${it.email ?: "-"}") }
            }
            4 -> {
                println("\n--- Contacts (${book.size()}) ---")
                book.all().forEachIndexed { i, c ->
                    println("${i+1}. ${c.name} | ${c.phone} | ${c.email ?: "-"}")
                }
            }
            5 -> println(book.stats())
            6 -> {
                val content = book.all().joinToString("\n") { "${it.name}|${it.phone}|${it.email ?: ""}" }
                file.writeText(content)
                println("Saved to ${file.absolutePath}")
            }
            7 -> { println("Goodbye!"); break }
            else -> println("Invalid choice")
        }
    }
}
