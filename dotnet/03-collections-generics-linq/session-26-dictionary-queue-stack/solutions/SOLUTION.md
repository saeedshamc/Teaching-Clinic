# پاسخ تمرین‌های جلسه ۲۶

## آسان
1. `var freq=new Dictionary<string,int>(); foreach(var w in text.Split(' ')) freq[w]=freq.GetValueOrDefault(w)+1;`
2. Queue: Enqueue/Dequeue؛ Stack: Push/Pop
3. `new SortedDictionary<string,int>()` — iteration مرتب است.

## متوسط
4. `if(dict.TryGetValue(key,out var val)) ...`
5. `Queue<Patient>` — Enqueue برای ورود، Dequeue برای صدا زدن.

## سخت
```csharp
class LRU{
  private Dictionary<string,LinkedListNode<(string key,string val)>> _map=new();
  private LinkedList<(string key,string val)> _list=new();
  private int _cap;
  public string? Get(string key){...move to front...}
  public void Put(string key,string val){...evict tail if full...}
}
// یا ساده‌تر: Dictionary + Queue با timestamp
```
