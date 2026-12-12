# پاسخ تمرین‌های جلسه ۴۰

## آسان
1. `static async Task<int> GetNum(){await Task.Delay(100);return 42;}`
2. `var s=await File.ReadAllTextAsync(path);`
3. `Func<Task<int>> f=async()=>{await Task.Delay(10);return 99;};`

## متوسط
4. `await Task.WhenAll(t1,t2,t3)`
5. `try{await FailingAsync()}catch(Exception ex){...}`
6. `var winner=await Task.WhenAny(t1,t2);`

## سخت
```csharp
async Task Process(IProgress<int> progress){
  for(int i=0;i<100;i++){await Task.Delay(10);progress?.Report(i);}
}
// usage: var p=new Progress<int>(i=>Console.WriteLine($"{i}%")); await Process(p);
```
