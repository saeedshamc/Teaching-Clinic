# پاسخ تمرین‌های جلسه ۴۳

## آسان
1. `Parallel.ForEach(items, x=>Process(x));`
2. `nums.AsParallel().Sum()`
3. `Parallel.Invoke(()=>A(),()=>B(),()=>C())`

## متوسط
4. `nums.AsParallel().AsOrdered().Where(...)`
5. `nums.AsParallel().WithDegreeOfParallelism(4)`

## سخت
```csharp
// Monte Carlo Pi
static double EstimatePi(int samples){
  int inside=0;
  Parallel.For(0,samples,()=>0,(i,state,local)=>{
    var x=Random.Shared.NextDouble();var y=Random.Shared.NextDouble();
    if(x*x+y*y<=1)local++;return local;
  },local=>Interlocked.Add(ref inside,local));
  return 4.0*inside/samples;
}
```
