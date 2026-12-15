# راه‌حل تمرین‌های جلسه ۱۳

پروژه کامل در `src/` موجود است. نکات کلیدی:

## آسان

- افزودن: `book.add(Contact(name, phone, email))` — email اختیاری است (`String?`)
- لیست: `book.all()` لیست مرتب‌شده برمی‌گرداند
- حذف: `book.remove(name)` با `equals(name, ignoreCase = true)`

## متوسط

- جستجو: `book.findAll(query)` در name/phone/email جستجو می‌کند
- ذخیره: `file.writeText(content)` با فرمت `name|phone|email`

## سخت

- اعتبارسنجی: `require(contact.name.isNotBlank())` در `add`
- آمار: `book.stats()` با `count { it.email != null }`

## اجرای پروژه

```bash
kotlinc Main.kt Contact.kt AddressBook.kt -include-runtime -d addressbook.jar
java -jar addressbook.jar
```

یا در IDE یک Kotlin/JVM project بسازید و همین فایل‌ها را بگذارید.
