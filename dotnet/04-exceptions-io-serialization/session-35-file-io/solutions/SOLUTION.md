# پاسخ تمرین‌های جلسه ۳۵

## آسان
1. `File.WriteAllText("data.txt","متن"); var s=File.ReadAllText("data.txt");`
2. `var p=Path.Combine("folder","file.txt");`
3. `Directory.GetFiles("path","*.txt")`

## متوسط
4. `int count=0; using var r=new StreamReader(path); while(r.ReadLine()!=null)count++;`
5. `File.AppendAllText("app.log",$"{DateTime.Now}: event\n");`

## سخت
```csharp
var watcher=new FileSystemWatcher(path);
watcher.Created+=(_,e)=>Console.WriteLine($"Created: {e.Name}");
watcher.Changed+=(_,e)=>Console.WriteLine($"Changed: {e.Name}");
watcher.EnableRaisingEvents=true;
```
