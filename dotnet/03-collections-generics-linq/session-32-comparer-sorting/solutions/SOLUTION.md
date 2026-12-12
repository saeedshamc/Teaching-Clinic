# پاسخ تمرین‌های جلسه ۳۲

## آسان
1. `class Student:IComparable<Student>{public int CompareTo(Student? o)=>Grade.CompareTo(o!.Grade);}`
2. `list.Sort((a,b)=>string.Compare(b.Name,a.Name));`
3. `list.OrderBy(x=>x.Category).ThenBy(x=>x.Price)`

## متوسط
4. `class ProductComparer:IComparer<Product>{Compare→Price then Name}`
5. `new SortedSet<int>(Comparer<int>.Create((a,b)=>b.CompareTo(a)))`

## سخت
```csharp
static IEnumerable<T> TopN<T>(IEnumerable<T> src,int n,IComparer<T> cmp){
  var heap=new SortedSet<T>(cmp); // یا PriorityQueue در .NET 6+
  foreach(var x in src){
    if(heap.Count<n)heap.Add(x);
    else if(cmp.Compare(x,heap.Min)>0){heap.Remove(heap.Min);heap.Add(x);}
  }
  return heap.OrderByDescending(x=>x,cmp);
}
// یا ساده: src.OrderByDescending(x=>x,cmp).Take(n)
```
