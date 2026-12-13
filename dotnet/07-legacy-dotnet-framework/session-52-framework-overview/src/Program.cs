// جلسه ۵۲ — نمای کلی .NET Framework (Legacy)
// این session روی .NET 10 اجرا می‌شود ولی مفاهیم legacy را نشان می‌دهد

Console.WriteLine("=== .NET Framework vs .NET Modern ===");

// مقایسهٔ runtime info
Console.WriteLine($"Runtime: {System.Runtime.InteropServices.RuntimeInformation.FrameworkDescription}");
Console.WriteLine($"OS: {System.Runtime.InteropServices.RuntimeInformation.OSDescription}");

// .NET Framework concepts — در .NET جدید معادلشان:
Console.WriteLine("\n=== Legacy → Modern ===");
Console.WriteLine("WebForms → ASP.NET Core MVC/Razor Pages");
Console.WriteLine("WCF → gRPC یا Web API");
Console.WriteLine("ASMX → Web API");
Console.WriteLine("Remoting → gRPC");
Console.WriteLine("BinaryFormatter → System.Text.Json");
Console.WriteLine("ArrayList → List<T>");
Console.WriteLine("ADO.NET → EF Core/Dapper");

// Legacy collection — non-generic (در .NET جدید هم هست ولی منسوخ)
Console.WriteLine("\n=== Legacy Collections ===");
var arrayList = new System.Collections.ArrayList { 1, "two", 3.0 };
Console.WriteLine($"ArrayList count: {arrayList.Count}");
Console.WriteLine($"Item[0]: {arrayList[0]} ({arrayList[0].GetType().Name})");

// Modern equivalent
var list = new List<object> { 1, "two", 3.0 };
Console.WriteLine($"List<object> count: {list.Count}");

// Hashtable — non-generic dictionary
var hashtable = new System.Collections.Hashtable { ["key1"] = "value1", ["key2"] = 42 };
Console.WriteLine($"Hashtable[key1]: {hashtable["key1"]}");

// Generic Dictionary — modern
var dict = new Dictionary<string, object> { ["key1"] = "value1", ["key2"] = 42 };
Console.WriteLine($"Dictionary[key1]: {dict["key1"]}");
