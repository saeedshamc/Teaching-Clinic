// جلسه ۲۶ — Dictionary، Queue و Stack

// Dictionary
var ages = new Dictionary<string, int> { ["علی"] = 30, ["سارا"] = 25 };
ages["رضا"] = 28;
ages.TryGetValue("مریم", out int mAge);
Console.WriteLine($"علی={ages["علی"]}, مریم={mAge} (TryGetValue fail → 0)");
Console.WriteLine($"Keys: {string.Join(", ", ages.Keys)}");

// SortedDictionary
var sorted = new SortedDictionary<string, int>();
sorted["banana"] = 2; sorted["apple"] = 1; sorted["cherry"] = 3;
Console.WriteLine($"Sorted keys: {string.Join(", ", sorted.Keys)}");

// Queue — صف چاپ
var printQueue = new Queue<string>();
printQueue.Enqueue("Doc1.pdf"); printQueue.Enqueue("Doc2.pdf");
Console.WriteLine($"Printing: {printQueue.Dequeue()}");
Console.WriteLine($"Next: {printQueue.Peek()}");

// Stack —undo
var history = new Stack<string>();
history.Push("state1"); history.Push("state2"); history.Push("state3");
Console.WriteLine($"Undo → {history.Pop()}");
