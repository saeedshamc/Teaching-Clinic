# پاسخ تمرین‌های جلسه ۴۷

## آسان
1. `record P(string N,int A);` — `new P("a",1)==new P("a",1)` → true
2. `var p2=p1 with{Age=31};`
3. `public string Name{get;init;}="";`

## متوسط
4. `record struct Point(int X,int Y);`
5. `record Order(int Id,Customer C,Item[] Items); record Customer(string N); record Item(string N,decimal P);`

## سخت
record با method می‌تواند behavior داشته باشد ولی propertyها init-only می‌مانند — immutable data + behavior.
