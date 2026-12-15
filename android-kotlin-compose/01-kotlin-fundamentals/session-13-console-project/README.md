# جلسه ۱۳ — پروژه کنسولی: سیستم مدیریت مخاطبین

## اهداف یادگیری

- همهٔ مبانی Kotlin (متغیر، نوع، null safety، کنترل جریان، توابع، کالکشن، exception) را در یک پروژهٔ واقعی ترکیب کنید.
- یک اپ کنسولی کوچک اما کامل بنویسید.
- ساختار کد تمیز با چند فایل و کلاس داشته باشید.

## پیش‌نیازها

- جلسات ۴ تا ۱۲ کامل شده باشند.

## زمان پیشنهادی

۹۰ دقیقه.

---

## بخش ۱ — مشخصات پروژه

یک **Address Book** (دفترچه تلفن) کنسولی با این قابلیت‌ها:

1. افزودن مخاطب (نام، شماره، ایمیل اختیاری)
2. حذف مخاطب با نام
3. جستجوی مخاطب با نام
4. نمایش همهٔ مخاطبین
5. ذخیره و بارگذاری از فایل (اختیاری — با File I/O)

---

## بخش ۲ — ساختار کد

```
src/
└── main/kotlin/
    ├── Main.kt          # نقطهٔ ورود و منوی اصلی
    ├── Contact.kt       # data class Contact
    └── AddressBook.kt   # کلاس مدیریت مخاطبین
```

### Contact.kt

```kotlin
data class Contact(
    val name: String,
    val phone: String,
    val email: String? = null
)
```

### AddressBook.kt

```kotlin
class AddressBook {
    private val contacts = mutableListOf<Contact>()

    fun add(contact: Contact) { contacts.add(contact) }
    fun remove(name: String): Boolean = contacts.removeIf { it.name.equals(name, ignoreCase = true) }
    fun find(name: String): Contact? = contacts.find { it.name.contains(name, ignoreCase = true) }
    fun all(): List<Contact> = contacts.toList()
    fun size() = contacts.size
}
```

### Main.kt

```kotlin
fun main() {
    val book = AddressBook()
    while (true) {
        println("\n=== Address Book ===")
        println("1. Add | 2. Remove | 3. Find | 4. List | 5. Exit")
        print("Choice: ")
        when (readLine()?.toIntOrNull()) {
            1 -> { /* add */ }
            2 -> { /* remove */ }
            3 -> { /* find */ }
            4 -> { /* list */ }
            5 -> break
            else -> println("Invalid choice")
        }
    }
}
```

---

## بخش ۳ — پیاده‌سازی

### افزودن

```kotlin
print("Name: "); val name = readLine() ?: ""
print("Phone: "); val phone = readLine() ?: ""
print("Email (optional): "); val email = readLine()?.takeIf { it.isNotBlank() }
book.add(Contact(name, phone, email))
```

### حذف

```kotlin
print("Name to remove: "); val name = readLine() ?: ""
if (book.remove(name)) println("Removed") else println("Not found")
```

### جستجو

```kotlin
print("Search: "); val query = readLine() ?: ""
val found = book.find(query)
if (found != null) println("Found: $found") else println("Not found")
```

### نمایش

```kotlin
book.all().forEachIndexed { i, c ->
    println("${i+1}. ${c.name} - ${c.phone} ${c.email?.let { "<$it>" } ?: ""}")
}
```

---

## بخش ۴ — بهبودها (اختیاری)

- **ذخیره در فایل**: با `File("contacts.txt").writeText(...)` و `readLines()`
- **اعتبارسنجی**: با `require` برای نام و شماره
- **مرتب‌سازی**: `contacts.sortedBy { it.name }`
- **آمار**: تعداد کل، با ایمیل، بدون ایمیل

---

## جمع‌بندی

این پروژه همهٔ مبانی Kotlin را ترکیب می‌کند: data class، mutableListOf، null safety، when، توابع، exception handling و I/O.

**فاز بعدی:** فاز ۲ — شی‌گرایی و کالکشن‌های Kotlin (جلسات ۱۴–۲۷)
