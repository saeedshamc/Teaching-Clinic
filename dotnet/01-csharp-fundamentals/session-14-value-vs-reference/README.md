# جلسه ۱۴ — Value Type در برابر Reference Type

## اهداف یادگیری
- تفاوت fundamental انواع داده را بفهمید
- Stack و Heap را درک کنید
- Pass by value در برابر pass by reference را تمرین کنید

## پیش‌نیازها
- جلسهٔ ۱۳

## مدت زمان پیشنهادی
۵۰ دقیقه

---

## ۱. دسته‌بندی انواع

| Value Types | Reference Types |
|---|---|
| `int`, `double`, `bool`, `char` | `string`, `class` |
| `struct`, `enum` | `array`, `delegate` |
| `DateTime`, `Guid`, `decimal` | `interface` |
| `Nullable<T>` | `dynamic` |

**Value Type:** روی Stack ذخیره می‌شود، کپی می‌شود.
**Reference Type:** روی Heap، ارجاع (pointer) پاس می‌شود.

## ۲. رفتار کپی

```csharp
int a = 5;
int b = a;      // کپی — b مستقل است
b = 10;
Console.WriteLine(a);   // 5 (تغییر نکرد)

var p1 = new Person { Name = "Ali" };
var p2 = p1;            // ارجاع — همان آبجکت!
p2.Name = "Reza";
Console.WriteLine(p1.Name);   // "Reza" (تغییر کرد!)
```

## ۳. Stack و Heap

```
Stack (سریع، LIFO):
  int x = 5;        → مقدار 5 روی stack

Heap (کندتر، GC-managed):
  var p = new Person();  → آبجکت روی heap، p روی stack اشاره می‌کند
```

## ۴. Pass by value در متدها

```csharp
static void Modify(int x) { x = 99; }        // کپی — اصلی تغییر نمی‌کند
static void ModifyRef(ref int x) { x = 99; }  // ارجاع — تغییر می‌کند
static void ModifyObj(Person p) { p.Name = "New"; }  // ارجاع به heap — تغییر می‌کند
```

## ۵. string — استثنا

`string` Reference Type است ولی **immutable** — هر "تغییر" رشتهٔ جدید می‌سازد:

```csharp
string s = "hello";
s = s + " world";   // رشتهٔ جدید — s قدیمی GC می‌شود
```

## ۶. Boxing و Unboxing

```csharp
int x = 5;
object obj = x;           // boxing — int → object (heap)
int y = (int)obj;         // unboxing — object → int
```

هزینه دارد — در Genericها استفاده نمی‌شود.

## خطاهای رایج
- فرض کردن `class` مثل `struct` → تغییر ناخواسته
- `==` روی classها → مرجع مقایسه می‌شود نه محتوا
- string concat در حلقه → immutable بودن را فراموش نکنید

## جمع‌بندی
- Value: کپی، stack، سریع — برای داده‌های کوچک
- Reference: ارجاع، heap، GC — برای آبجکت‌ها و داده‌های بزرگ
- جلسهٔ بعد: انواع متداول
