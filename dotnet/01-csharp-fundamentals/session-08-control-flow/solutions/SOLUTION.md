# پاسخ تمرین‌های جلسه ۸

## آسان
1. `if (n>0) ... else if (n<0) ... else ...`
2. `"شنبه" => "Saturday", "یکشنبه" => "Sunday", ...`
3. `bool isActive = true; string s = isActive ? "فعال" : "غیرفعال";`

## متوسط
4. `data switch { int i => "int", string s => "string", bool b => "bool", null => "null", _ => "other" }`
5. `score switch { >=90=>"A", >=80=>"B", >=70=>"C", >=60=>"D", _=>"F" }`

## سخت
```csharp
string Parity(int n) => n switch
{
    > 0 when n % 2 == 0 => "زوج مثبت",
    > 0 => "فرد مثبت",
    < 0 when n % 2 == 0 => "زوج منفی",
    < 0 => "فرد منفی",
    _ => "صفر",
};
```
