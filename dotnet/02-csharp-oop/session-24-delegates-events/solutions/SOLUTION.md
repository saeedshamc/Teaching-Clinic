# پاسخ تمرین‌های جلسه ۲۴

## آسان
1. `Func<int,int,int>[] ops={Add,Sub,Mul}; foreach(var op in ops) Console.WriteLine(op(10,5));`
2. `Action<string>[] loggers={Console.WriteLine, msg=>File.AppendAllText("log.txt",msg)};`
3. `public event Action<string>? OnData; public void Receive(string d)=>OnData?.Invoke(d);`

## متوسط
4. `class Timer{public event Action? Tick;private int _count;public void Start(){for(int i=0;i<5;i++)Tick?.Invoke();}}`
5. `btn.Clicked+=h1; btn.Clicked+=h2;` — هر دو اجرا می‌شوند.

## سخت
```csharp
class EventBus{
  private Dictionary<Type,Delegate> _handlers=new();
  public void Subscribe<T>(Action<T> h){...}
  public void Publish<T>(T data){if(_handlers.TryGetValue(typeof(T),out var d))((Action<T>)d)(data);}
}
// publisher فقط bus.Publish(new OrderPlaced(...)) — بدون دانستن subscriber
```
