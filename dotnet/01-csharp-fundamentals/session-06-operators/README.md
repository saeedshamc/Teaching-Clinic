# جلسه ۶ — عملگرها و عبارت‌ها

## اهداف یادگیری
- همهٔ عملگرهای C# را بشناسید
- عملگرهای null-conditional و null-coalescing را یاد بگیرید
- String interpolation و composite formatting را مقایسه کنید

## پیش‌نیازها
- جلسهٔ ۵

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. عملگرهای حسابی و مقایسه‌ای

```csharp
int a = 10, b = 3;
a + b   // 13
a - b   // 7
a * b   // 30
a / b   // 3  (int/int → int!)
a % b   // 1  (باقی‌مانده)

// عملگرهای ترکیبی
a += 5;  a -= 2;  a *= 3;
a++;  ++a;  a--;  --a;   // پیش/پسincrement
```

## ۲. عملگرهای منطقی و بیتwise

```csharp
bool x = true, y = false;
x && y   // AND
x || y   // OR
!x       // NOT
x ^ y    // XOR

// بیتwise روی int
int p = 0b1100, q = 0b1010;
p & q    // AND بیتی
p | q    // OR بیتی
p ^ q    // XOR بیتی
~p       // NOT بیتی
p << 2   // shift left
p >> 1   // shift right
```

## ۳. عملگرهای null

```csharp
string? name = null;
string result = name ?? "مهمان";        // null-coalescing
int? age = null;
int realAge = age ?? 0;
int len = name?.Length ?? 0;           // null-conditional
bool has = name?.Contains("a") == true;
```

## ۴. عملگرهای مقایسه‌ای و is/as

```csharp
5 == 5    // برابر
5 != 3    // نامساوی
5 > 3     // بزرگ‌تر
5 >= 5    // بزرگ‌تر یا مساوی
"a" == "a"  // رشته‌ها با == مقایسه می‌شوند (محتوا)

object obj = "hello";
if (obj is string s) Console.WriteLine(s);   // pattern
string? str = obj as string;                  // as → null اگر نشد
```

## ۵. Ternary و عملگرها در یر

```csharp
int max = a > b ? a : b;              // ternary
bool adult = age >= 18 && hasId;      // ترکیب
```

## خطاهای رایج
- `int/int` اعشار را حذف می‌کند → برای تقسیم دقیق `double` یا `/ (double)b`
- `==` روی objectها مرجع را مقایسه می‌کند → برای رشته `Equals` یا `==` (رشته‌ها overload شده‌اند)
- `?.` و `??` را قاطی نکنید: `a?.b ?? c`

## جمع‌بندی
- `??` و `?.` برای کد null-safe ضروری‌اند
- `is`/`as` برای type checking امن
- جلسهٔ بعد: رشته‌ها
