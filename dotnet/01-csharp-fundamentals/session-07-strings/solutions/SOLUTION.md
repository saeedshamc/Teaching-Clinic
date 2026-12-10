# پاسخ تمرین‌های جلسه ۷

## آسان
1. `Console.WriteLine($"نام: {name}، سن: {age}");`
2. `"  Hi  ".Trim()` → "Hi"؛ `ToUpper()` → "HI"؛ `ToLower()` → "hi".
3. `"a,b,c".Split(',')` → ["a","b","c"]؛ `string.Join("-", arr)` → "a-b-c".

## متوسط
4. StringBuilder در حلقه ۱۰۰۰‌تایی تقریباً آنی است؛ `+` در هر iteration رشتهٔ جدید می‌سازد و کندتر است (مخصوصاً برای دادهٔ بزرگ).
5. `"hello".Replace('l','L')` → "heLLo"؛ `"5".PadLeft(3,'0')` → "005".

## سخت
```csharp
static bool IsValidName(string name)
{
    if (string.IsNullOrWhiteSpace(name) || name.Length < 3) return false;
    return name.All(c => char.IsLetter(c) || c == ' ');
}
```
