# پاسخ تمرین‌های جلسه ۵۰

## آسان
1. `public class P(string n,int a){public string N{get;}=n;public int A{get;}=a;}`
2. `int[] a=[1,2,3]; List<int> l=[1,2,3];`
3. `int[] b=[..a,4,5];`

## متوسط
4. `public record Person(string Name,int Age);`
5. `List<string> names=["a","b"]; IEnumerable<int> nums=[1,2,3];`

## سخت
```csharp
public class Team(string name,params Player[] players){...}
var team=new Team("X",new Player("A"),new Player("B"));
// یا با collection expression: new Team("X",[new Player("A")])
```
