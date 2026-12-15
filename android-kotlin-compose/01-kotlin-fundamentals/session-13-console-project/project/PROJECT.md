# پروژه نهایی فاز ۱ — Address Book

این پروژه فاز ۱ را جمع‌بندی می‌کند. کد کامل در `src/` موجود است:

- `Main.kt` — منوی اصلی و منطق ورودی
- `Contact.kt` — data class
- `AddressBook.kt` — منطق مدیریت

## اجرا

```bash
kotlinc src/*.kt -include-runtime -d addressbook.jar
java -jar addressbook.jar
```

##‌ها

- افزودن/حذف/جستجو/لیست مخاطبین
- ذخیره و بارگذاری از فایل
- اعتبارسنجی ورودی
- آمار مخاطبین
