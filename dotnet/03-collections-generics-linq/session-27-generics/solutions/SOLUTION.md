# پاسخ تمرین‌های جلسه ۲۷

## آسان
1. `class Pair<A,B>{public A First{get;set;}public B Second{get;set;}}`
2. `static void Swap<T>(ref T a, ref T b){var t=a;a=b;b=t;}`
3. `static T? Find<T>(IEnumerable<T> items, Predicate<T> pred) => items.FirstOrDefault(pred);`

## متوسط
4. `class MyStack<T>{private List<T> _items=new();public void Push(T x)=>_items.Add(x);public T Pop(){var x=_items[^1];_items.RemoveAt(^1);return x;}}`
5. `static T? DefaultIfNull<T>(T? v) where T:struct=>v;` / `where T:class=>v??throw`

## سخت
```csharp
interface IEntity{int Id{get;}string Name{get;}}
interface IRepository<T> where T:IEntity{void Add(T e);T?Get(int id);}
class EntityRepository<T>:IRepository<T> where T:class,IEntity,new(){...}
```
