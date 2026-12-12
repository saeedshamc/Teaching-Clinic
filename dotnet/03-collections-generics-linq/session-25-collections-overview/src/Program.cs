// جلسه ۲۵ — نمای کلی کالکشن‌ها

// List<T>
var list = new List<int> { 3, 1, 4, 1, 5 };
list.Add(9);
list.Insert(0, 7);
Console.WriteLine($"List: {string.Join(", ", list)} — Count={list.Count}");
list.Sort();
Console.WriteLine($"Sorted: {string.Join(", ", list)}");
list.Remove(1);   // اولین ۱
list.RemoveAll(x => x > 8);
Console.WriteLine($"After remove: {string.Join(", ", list)}");

// interface در signature
static double Average(IReadOnlyList<int> nums) => nums.Average();
Console.WriteLine($"Average: {Average(list):F2}");

// Quick demo of other collections
var set = new HashSet<int> { 1, 2, 2, 3 };   // تکرار حذف می‌شود
Console.WriteLine($"HashSet: {string.Join(", ", set)} — Count={set.Count}");

var queue = new Queue<string>();
queue.Enqueue("اول"); queue.Enqueue("دوم");
Console.WriteLine($"Dequeue: {queue.Dequeue()}");

var stack = new Stack<int>();
stack.Push(1); stack.Push(2); stack.Push(3);
Console.WriteLine($"Pop: {stack.Pop()}");   // 3 — LIFO
