# پاسخ تمرین‌های جلسه ۲۱

## آسان
1. `interface IFlyable{void Fly();} class Bird:IFlyable{...} class Airplane:IFlyable{...}`
2. `interface ILogger{void Log(string m);} class FileLogger:ILogger{...}`
3. `IEnumerable<int> Gen(){yield return 1; yield return 2;}`

## متوسط
4. `class Phone:IPhone,ICamera,IMusicPlayer{...}` — هر interface متد خودش.
5. `interface ILogger{void Log(string m); void LogError(string m)=>Log($"ERR:{m}");}`

## سخت
```csharp
interface IRepository<T>{void Add(T item);T? Get(int id);IEnumerable<T> All();}
class ListRepository<T>:IRepository<T>{private List<T> _items=new(); ...}
```
