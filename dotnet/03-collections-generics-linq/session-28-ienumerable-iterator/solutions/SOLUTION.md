# پاسخ تمرین‌های جلسه ۲۸

## آسان
1. `static IEnumerable<int> Range(int s,int e){for(int i=s;i<=e;i++)yield return i;}`
2. `static IEnumerable<long> Fib(int n){long a=0,b=1;for(int i=0;i<n;i++){yield return a;(a,b)=(b,a+b);}}`
3. `static IEnumerable<string> ReadLines(string p){using var r=new StreamReader(p);string?l;while((l=r.ReadLine())!=null)yield return l;}`

## متوسط
4. `static IEnumerable<TResult> MySelect<T,TResult>(IEnumerable<T> s,Func<T,TResult> f){foreach(var x in s)yield return f(x);}`
5. `static IEnumerable<List<T>> Batch<T>(IEnumerable<T> s,int n){var b=new List<T>();foreach(var x in s){b.Add(x);if(b.Count==n){yield return b;b=new();}}if(b.Count>0)yield return b;}`

## سخت
```csharp
static IEnumerable<T> Merge<T>(IEnumerable<T> a,IEnumerable<T> b) where T:IComparable<T>{
  using var ea=a.GetEnumerator();using var eb=b.GetEnumerator();
  bool ha=ea.MoveNext(),hb=eb.MoveNext();
  while(ha&&hb){if(ea.Current.CompareTo(eb.Current)<=0){yield return ea.Current;ha=ea.MoveNext();}else{yield return eb.Current;hb=eb.MoveNext();}}
  while(ha){yield return ea.Current;ha=ea.MoveNext();}
  while(hb){yield return eb.Current;hb=eb.MoveNext();}
}
```
