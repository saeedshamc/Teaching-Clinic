# پاسخ تمرین‌های جلسه ۲۵

## آسان
1. `var l=new List<string>{"رضا","علی","سارا"}; l.Sort(); l.ForEach(Console.WriteLine);`
2. `var s=new HashSet<int>{1,2,2,3};` → Count=3
3. Queue: Enqueue/Dequeue FIFO؛ Stack: Push/Pop LIFO

## متوسط
4. `static T Max<T>(IReadOnlyList<T> list) where T:IComparable<T> => list.Max();`
5. `list.RemoveAll(x=>x%2==0);`

## سخت
LinkedList برای insert مکرر در وسط O(1) است ولی List با index O(n) — برای ۱۰۰۰ insert linked سریع‌تر است، ولی برای دسترسی تصادفی List بهتر.
