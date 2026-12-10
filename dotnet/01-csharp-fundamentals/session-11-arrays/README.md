# جلسه ۱۱ — آرایه‌ها

## اهداف یادگیری
- آرایه‌های یک‌بعدی و چندبعدی بسازید
- `Array` متدها و `Length`/`LongLength` را بشناسید
- jagged array و تفاوت با rectangular را درک کنید

## پیش‌نیازها
- جلسهٔ ۱۰

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. آرایهٔ یک‌بعدی

```csharp
int[] nums = new int[5];          // [0,0,0,0,0]
int[] nums2 = { 1, 2, 3, 4, 5 };  // initializer
int[] nums3 = new int[] { 10, 20 };
int[,] matrix = new int[3, 4];    // rectangular 3×4
int[][] jagged = new int[3][];    // آرایهٔ آرایه
```

## ۲. دسترسی و حلقه

```csharp
nums[0] = 42;
Console.WriteLine(nums.Length);   // تعداد عناصر

for (int i = 0; i < nums.Length; i++)
    nums[i] *= 2;

foreach (var n in nums)
    Console.WriteLine(n);
```

## ۳. متدهای Array

```csharp
Array.Sort(nums);                 // مرتب‌سازی
Array.Reverse(nums);              // معکوس
Array.IndexOf(nums, 42);          // جستجوی خطی
Array.Find(nums, n => n > 10);    // جستجو با predicate
Array.Exists(nums, n => n % 2 == 0);
Array.ForEach(nums, n => Console.WriteLine(n));
Array.Resize(ref nums, 10);       // تغییر اندازه
Array.Copy(src, dest, len);       // کپی
```

## ۴. چندبعدی

```csharp
int[,] grid = { {1,2,3}, {4,5,6} };   // 2×3
grid[0, 1] = 99;                       // سطر ۰، ستون ۱

int[][] jagged = { new[]{1,2}, new[]{3}, new[]{4,5,6} };
jagged[0][1] = 22;
```

## ۵. Span و Memory (اشاره به جلسهٔ ۵۱)

برای آرایه‌های بزرگ بدون کپی: `Span<int> span = nums;`

## خطاهای رایج
- `nums[5]` روی آرایهٔ ۵تایی → IndexOutOfRange (index از ۰)
- تغییر اندازه بدون `Array.Resize` → ممکن نیست، اندازه ثابت است
- jagged در برابر rectangular → دسترسی متفاوت

## جمع‌بندی
- آرایه‌ها اندازهٔ ثابت دارند
- برای لیست داینامیک از `List<T>` استفاده کنید (جلسهٔ ۲۵)
- جلسهٔ بعد: ورودی/خروجی کنسول
