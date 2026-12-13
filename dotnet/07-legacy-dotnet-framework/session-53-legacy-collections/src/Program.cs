// جلسه ۵۳ — کالکشن‌های Legacy

Console.WriteLine("=== Legacy Collections ===");

// ۱. ArrayList
var arrayList = new System.Collections.ArrayList();
arrayList.Add(42);
arrayList.Add("hello");
arrayList.Add(3.14);
Console.WriteLine($"ArrayList count: {arrayList.Count}");
Console.WriteLine($"Types: {arrayList[0].GetType().Name}, {arrayList[1].GetType().Name}");

// ۲. Hashtable
var hashtable = new System.Collections.Hashtable();
hashtable["name"] = "Ali";
hashtable["age"] = 30;
hashtable[42] = "answer";
Console.WriteLine($"Hashtable[name]: {hashtable["name"]}");
Console.WriteLine($"Hashtable[42]: {hashtable[42]}");

// ۳. SortedList
var sortedList = new System.Collections.SortedList();
sortedList["banana"] = 2;
sortedList["apple"] = 1;
sortedList["cherry"] = 3;
Console.WriteLine("SortedList keys (sorted):");
foreach (System.Collections.DictionaryEntry entry in sortedList)
    Console.WriteLine($"  {entry.Key} = {entry.Value}");

// ۴. Queue (non-generic)
var legacyQueue = new System.Collections.Queue();
legacyQueue.Enqueue("first");
legacyQueue.Enqueue(42);
legacyQueue.Enqueue("third");
Console.WriteLine($"Queue dequeue: {legacyQueue.Dequeue()}");
Console.WriteLine($"Queue peek: {legacyQueue.Peek()}");

// ۵. Stack (non-generic)
var legacyStack = new System.Collections.Stack();
legacyStack.Push("bottom");
legacyStack.Push("middle");
legacyStack.Push("top");
Console.WriteLine($"Stack pop: {legacyStack.Pop()}");

// ۶. Modern equivalents
Console.WriteLine("\n=== Modern Equivalents ===");

var modernList = new List<int> { 1, 2, 3 };
Console.WriteLine($"List<int>: {modernList.Count}");

var modernDict = new Dictionary<string, int> { ["a"] = 1, ["b"] = 2 };
Console.WriteLine($"Dictionary: {modernDict["a"]}");

var modernQueue = new Queue<string>();
modernQueue.Enqueue("first");
modernQueue.Enqueue("second");
Console.WriteLine($"Queue<string>: {modernQueue.Dequeue()}");

var modernStack = new Stack<string>();
modernStack.Push("bottom");
modernStack.Push("top");
Console.WriteLine($"Stack<string>: {modernStack.Pop()}");

// ۷. Performance demo
Console.WriteLine("\n=== Performance ===");
var sw = System.Diagnostics.Stopwatch.StartNew();
for (int i = 0; i < 100000; i++) arrayList.Add(i);
sw.Stop();
Console.WriteLine($"ArrayList Add 100k: {sw.ElapsedMilliseconds}ms");

sw.Restart();
var listInt = new List<int>();
for (int i = 0; i < 100000; i++) listInt.Add(i);
sw.Stop();
Console.WriteLine($"List<int> Add 100k: {sw.ElapsedMilliseconds}ms");
