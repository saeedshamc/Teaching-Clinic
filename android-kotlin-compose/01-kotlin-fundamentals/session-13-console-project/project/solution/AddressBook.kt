class AddressBook {
    private val contacts = mutableListOf<Contact>()

    fun add(contact: Contact) {
        require(contact.name.isNotBlank()) { "Name cannot be blank" }
        require(contact.phone.isNotBlank()) { "Phone cannot be blank" }
        contacts.add(contact)
    }

    fun remove(name: String): Boolean {
        return contacts.removeIf { it.name.equals(name, ignoreCase = true) }
    }

    fun find(name: String): Contact? {
        return contacts.find { it.name.contains(name, ignoreCase = true) }
    }

    fun findAll(query: String): List<Contact> {
        return contacts.filter {
            it.name.contains(query, ignoreCase = true) ||
            it.phone.contains(query) ||
            (it.email?.contains(query, ignoreCase = true) == true)
        }
    }

    fun all(): List<Contact> = contacts.sortedBy { it.name }

    fun size() = contacts.size

    fun stats(): String {
        val withEmail = contacts.count { it.email != null }
        return "Total: ${contacts.size}, With email: $withEmail, Without: ${contacts.size - withEmail}"
    }
}
