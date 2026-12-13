// پاسخ پروژهٔ جلسه ۵۲
Console.WriteLine("=== Legacy vs Modern ===");

// Legacy — ArrayList
var legacyList = new System.Collections.ArrayList();
for (int i = 0; i < 10000; i++) legacyList.Add(i);
Console.WriteLine($"ArrayList: {legacyList.Count} items");

// Modern — List<T>
var modernList = new List<int>();
for (int i = 0; i < 10000; i++) modernList.Add(i);
Console.WriteLine($"List<int>: {modernList.Count} items");

// Legacy — Hashtable
var legacyDict = new System.Collections.Hashtable();
for (int i = 0; i < 1000; i++) legacyDict[$"key{i}"] = i;
Console.WriteLine($"Hashtable: {legacyDict.Count} items");

// Modern — Dictionary<K,V>
var modernDict = new Dictionary<string, int>();
for (int i = 0; i < 1000; i++) modernDict[$"key{i}"] = i;
Console.WriteLine($"Dictionary: {modernDict.Count} items");

// Type safety demo
Console.WriteLine("\n=== Type Safety ===");
legacyList.Add("not an int");   // OK — any type
// modernList.Add("not an int"); // ❌ compile error
Console.WriteLine($"ArrayList allows mixed types: {[legacyList[0].GetType().Name, legacyList[10000].GetType().Name]}");
Console.WriteLine($"List<int> only allows int — compile-time check");
