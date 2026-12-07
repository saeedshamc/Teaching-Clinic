# جلسه ۲۰ — Capstone: Book Manager (فاز ۱)

## اهداف یادگیری
- ترکیب همهٔ مفاهیم فاز ۱
- ساختار دادهٔ complex
- CRUD operations
- file persistence
- menu-driven CLI

## پیش‌نیازها
- جلسه‌های ۱–۱۹

## پروژه: Book Manager

یک سیستم مدیریت کتاب بنویسید که:
1. کتاب‌ها را با title, author, year, pages ذخیره کند
2. عملیات CRUD داشته باشد (add, list, search, delete)
3. داده‌ها را در فایل ذخیره و بارگذاری کند
4. menu-driven interface داشته باشد
5. از nested tables و string functions استفاده کند

## ساختار داده

```lua
{
  books = {
    {title = "Lua Guide", author = "Saeed", year = 2024, pages = 300},
    {title = "Programming", author = "Ali", year = 2023, pages = 250},
  }
}
```

## عملیات

- **Add**: `table.insert(books, book)`
- **List**: `ipairs(books)` با format
- **Search**: `pairs` با string.find
- **Delete**: `table.remove` با index
- **Save**: serialize به فایل
- **Load**: deserialize از فایل

## کد این جلسه

`code/main.lua` یک پیاده‌سازی ساده است.
`project/solution/book_manager.lua` پیاده‌سازی کامل است.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
