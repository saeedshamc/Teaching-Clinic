# پاسخ تمرین‌های جلسه ۱۷

## آسان
1. `class Point{ public int X{get;} public int Y{get;} public Point(int x,int y){X=x;Y=y;} }`
2. `public string Name{get;set;}="";`
3. `public string FullName=>$"{First} {Last}";`

## متوسط
4. ```csharp
public Point():this(0,0){}
public Point(int v):this(v,v){}
public Point(int x,int y){X=x;Y=y;}```
5. `public class Settings{ public required string Env{get;init;} }`

## سخت
```csharp
public class Rectangle(double w, double h)
{
    public double Area => w * h;
    public double Perimeter => 2 * (w + h);
}
```
