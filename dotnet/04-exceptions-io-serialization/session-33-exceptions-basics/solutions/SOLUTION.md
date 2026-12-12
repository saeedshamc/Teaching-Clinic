# پاسخ تمرین‌های جلسه ۳۳

## آسان
1. `try{int.Parse(s)}catch(FormatException ex){...}`
2. `if(b==0) throw new DivideByZeroException();`
3. `finally{file?.Dispose();}`

## متوسط
4. `catch(HttpRequestException ex) when(ex.StatusCode==HttpStatusCode.NotFound){...}`
5. `throw ex` stack trace را از throw point ریست می‌کند؛ `throw;` اصلی را حفظ می‌کند.

## سخت
```csharp
record Result<T>(bool Success,T?Value,string?Error);
static Result<int> Parse(string s)=>int.TryParse(s,out var v)?new(true,v,null):new(false,0,"invalid");
// Exception برای خطاهای غیرمنتظره/برنامه‌نویسی؛ Result برای validation/business logic
```
