# پاسخ تمرین‌های جلسه ۲۳

## آسان
1. `enum Day{Sat,Sun,...}` + `switch(day){...}`
2. `[Flags] enum FilePerm{Read=1,Write=2,Delete=4}`
3. `struct Vector2{public double X,Y; public double Magnitude=>Math.Sqrt(X*X+Y*Y);}`

## متوسط
4. `enum Color{Red=0xFF0000,Green=0x00FF00,Blue=0x0000FF}` — یا struct `Color{byte R,G,B}` بهتر است.
5. `readonly struct Money{public decimal Amount{get;}public string Currency{get;} ...}`

## سخت
بهتر است به‌جای enum+struct از class hierarchy یا discriminated union (record + pattern) استفاده کنید. در .NET می‌توانید `abstract record Shape` + `record Circle(double R)` استفاده کنید که type-safe است.
